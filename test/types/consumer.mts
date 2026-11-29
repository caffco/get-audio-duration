import getDuration, {
  type DurationSource,
  type GetAudioDurationOptions,
  getAudioDurationInSeconds,
} from 'get-audio-duration'

const duration: Promise<number> = getDuration('audio.flac')
const blobDuration: Promise<number> = getAudioDurationInSeconds(new Blob())
const fileDuration: Promise<number> = getAudioDurationInSeconds(
  new File([], 'audio.flac'),
)

void duration
void blobDuration
void fileDuration

// @ts-expect-error Only file paths, Blobs and Files are supported.
getAudioDurationInSeconds(123)

// Both entry points export reusable duration selection types.
const sources: DurationSource[] = ['audio', 'container', 'video']
for (const durationSource of sources) {
  const options: GetAudioDurationOptions = { durationSource }
  const defaultDuration: Promise<number> = getDuration('audio.flac', options)
  const namedDuration: Promise<number> = getAudioDurationInSeconds(
    new Blob(),
    options,
  )
  void defaultDuration
  void namedDuration
}

const defaultOptions: GetAudioDurationOptions = {}
getDuration('audio.flac', defaultOptions)
getAudioDurationInSeconds('audio.flac', { durationSource: undefined })

// @ts-expect-error Only audio, container and video sources are supported.
getDuration('audio.flac', { durationSource: 'subtitle' })
// @ts-expect-error The named export enforces the same duration sources.
getAudioDurationInSeconds('audio.flac', { durationSource: 'subtitle' })
// @ts-expect-error The exported source type rejects unsupported sources.
const invalidSource: DurationSource = 'subtitle'
// @ts-expect-error The exported options type rejects unsupported sources.
const invalidOptions: GetAudioDurationOptions = { durationSource: 'subtitle' }
void invalidSource
void invalidOptions
