// Keep the implementation ESM-only; CommonJS callers retain the same async API.
const getAudioDurationInSeconds: typeof import('./index.js').default = async (
  input,
  options,
) => {
  const { default: getDuration } = await import('./index.js')
  return getDuration(input, options)
}

export default getAudioDurationInSeconds
export { getAudioDurationInSeconds }

export type { DurationSource, GetAudioDurationOptions } from './index.js' with {
  'resolution-mode': 'import',
}
