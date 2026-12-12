import { parseRedirectUri } from '.'

describe('parseRedirectUri', () => {
  it('keeps http, https and custom-scheme client callbacks', () => {
    expect(parseRedirectUri('http://127.0.0.1:40299/callback')).toBe(
      'http://127.0.0.1:40299/callback'
    )
    expect(parseRedirectUri('https://mcp.devopness.com/callback')).toBe(
      'https://mcp.devopness.com/callback'
    )
    expect(parseRedirectUri('cursor://callback')).toBe('cursor://callback')
  })

  it.each([
    'javascript:alert(1)',
    'data:text/html,hello',
    'vbscript:msgbox(1)',
  ])('rejects the %s protocol', (redirectUri) => {
    expect(parseRedirectUri(redirectUri)).toBeNull()
  })

  it.each([undefined, null, 42, '', '   ', 'not a url'])(
    'rejects the invalid value %p',
    (redirectUri) => {
      expect(parseRedirectUri(redirectUri)).toBeNull()
    }
  )
})
