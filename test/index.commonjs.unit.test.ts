import { beforeEach, describe, expect, it, vi } from 'vitest'
import getDuration, { getAudioDurationInSeconds } from '../src/index.cjs'
import getEsmDuration from '../src/index.js'

vi.mock('../src/index.js', () => ({ default: vi.fn() }))

beforeEach(() => {
  vi.mocked(getEsmDuration).mockReset().mockResolvedValue(7)
})

it('exposes the same CommonJS function as the default and named exports', () => {
  expect(getDuration).toBe(getAudioDurationInSeconds)
})

describe.each`
  fn                           | description
  ${getDuration}               | ${'default export'}
  ${getAudioDurationInSeconds} | ${'named export'}
`('CommonJS $description', ({ fn }) => {
  it('forwards the input without options and returns an async duration', async () => {
    const input = new Uint8Array([1, 2, 3])
    const result = fn(input)

    expect(result).toBeInstanceOf(Promise)
    await expect(result).resolves.toBe(7)
    expect(getEsmDuration).toHaveBeenCalledExactlyOnceWith(input, undefined)
    expect(vi.mocked(getEsmDuration).mock.calls[0][0]).toBe(input)
  })

  it.each(['audio', 'video', 'container'] as const)(
    'forwards the %s durationSource options unchanged',
    async (durationSource) => {
      const input = new Blob(['input contents'])
      const options = { durationSource }

      await expect(fn(input, options)).resolves.toBe(7)
      expect(getEsmDuration).toHaveBeenCalledExactlyOnceWith(input, options)
      expect(vi.mocked(getEsmDuration).mock.calls[0][0]).toBe(input)
      expect(vi.mocked(getEsmDuration).mock.calls[0][1]).toBe(options)
    },
  )

  it('propagates ESM implementation errors unchanged', async () => {
    const error = new Error('No duration found!')
    vi.mocked(getEsmDuration).mockRejectedValueOnce(error)

    await expect(fn('file')).rejects.toBe(error)
  })
})
