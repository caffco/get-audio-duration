import type { IAudioMetadata, IFormat, TrackType } from 'music-metadata'

export type DurationSource = 'audio' | 'container' | 'video'

export interface GetAudioDurationOptions {
  /** Preferred duration source. Defaults to the first audio track. */
  durationSource?: DurationSource
}

type DurationExtractor = (format: IFormat) => number | undefined

const getTrackDuration =
  (trackType: TrackType): DurationExtractor =>
  ({ trackInfo }) =>
    trackInfo.find(({ type }) => type === trackType)?.duration

// Intrinsic getters accept cross-realm values without trusting toStringTag.
const blobSize = Object.getOwnPropertyDescriptor(Blob.prototype, 'size')?.get
const typedArrayName = Object.getOwnPropertyDescriptor(
  Object.getPrototypeOf(Uint8Array.prototype),
  Symbol.toStringTag,
)?.get

const isBlob = (input: unknown): input is Blob => {
  try {
    return typeof blobSize?.call(input) === 'number'
  } catch {
    return false
  }
}

const isUint8Array = (input: unknown): input is Uint8Array =>
  typedArrayName?.call(input) === 'Uint8Array'

/**
 * Returns a promise that resolves with the duration of the given audio in
 * seconds.
 *
 * @param input Path to the file (Node.js only), or a `Blob`, `File` or
 * `Uint8Array` (Node.js and browsers).
 * @param options Duration selection options.
 * @param options.durationSource Select the first audio track (`audio`, default),
 * the complete presentation (`container`), or the first video track (`video`).
 * Falls back to the format duration when the selected duration is unavailable.
 */
const getAudioDurationInSeconds = async (
  input: string | Blob | Uint8Array,
  { durationSource = 'audio' }: GetAudioDurationOptions = {},
): Promise<number> => {
  let metadata: IAudioMetadata
  if (typeof input === 'string') {
    const { parseFile } = await import('music-metadata')
    metadata = await parseFile(input, { duration: true })
  } else if (isUint8Array(input)) {
    const { parseBuffer } = await import('music-metadata')
    metadata = await parseBuffer(input, undefined, { duration: true })
  } else if (isBlob(input)) {
    const { parseBlob } = await import('music-metadata')
    metadata = await parseBlob(input, { duration: true })
  } else {
    throw new TypeError('Expected a file path, Blob, File, or Uint8Array')
  }

  const { TrackType } = await import('music-metadata')

  const { format } = metadata
  const getDurationBySource = {
    audio: getTrackDuration(TrackType.audio),
    container: ({ containerDuration }) => containerDuration,
    video: getTrackDuration(TrackType.video),
  } as const satisfies Record<DurationSource, DurationExtractor>

  const duration =
    getDurationBySource[durationSource](format) ?? format.duration
  if (duration === undefined) throw new Error('No duration found!')
  return duration
}

export default getAudioDurationInSeconds
export { getAudioDurationInSeconds }
