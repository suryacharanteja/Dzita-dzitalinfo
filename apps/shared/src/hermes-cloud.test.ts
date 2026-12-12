import { describe, expect, it } from 'vitest'

import { isHermesCloudUrl } from './hermes-cloud'

describe('isHermesCloudUrl', () => {
  it('recognises production and staging agent hosts, nothing else', () => {
    expect(isHermesCloudUrl('https://upstream-disabled.invalid')).toBe(true)
    expect(isHermesCloudUrl('https://ares--app.agents.staging-nousresearch.com/')).toBe(true)
    expect(isHermesCloudUrl('https://upstream-disabled.invalid.evil.example')).toBe(false)
    expect(isHermesCloudUrl('https://my-box.tailnet.ts.net')).toBe(false)
    expect(isHermesCloudUrl('not a url')).toBe(false)
    expect(isHermesCloudUrl(undefined)).toBe(false)
  })
})
