import { incorrectIpAddressMsg, validateIpAddress } from './validateIpAddress'

describe('validateIpAddress', () => {
  it.each(['192.168.1.1', '255.255.255.255', '2001:db8::1', '::1'])(
    'accepts a valid IP address: %s',
    (value) => {
      expect(validateIpAddress(value)).toBe(true)
    }
  )

  it.each([
    'not-an-ip',
    '256.0.0.1',
    '192.168.1',
    '192.168.1.1/32',
    '2001:db8::g',
  ])('rejects an invalid IP address: %s', (value) => {
    expect(validateIpAddress(value)).toBe(incorrectIpAddressMsg)
  })
})
