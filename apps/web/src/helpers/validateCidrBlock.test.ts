import {
  buildCidrIncorrectRangeMsg,
  buildCidrSuffixInvalidMsg,
  buildParentNetworkInvalidMsg,
  incorrectCidrFormatMsg,
  validateCidrBlock,
} from './validateCidrBlock'

describe('validateCidrBlock', () => {
  describe('CIDR format validation', () => {
    it.each([
      'not-an-ip',
      '192.168.1.1',
      '192.168.1.1/-30',
      '192.168.1.1/3.5',
      '2001:db8::/32',
    ])('rejects invalid CIDR format: %s', (value) => {
      expect(validateCidrBlock(value)).toBe(incorrectCidrFormatMsg)
    })

    it('accepts a valid IPv4 CIDR', () => {
      expect(validateCidrBlock('1.1.0.0/15')).toBe(true)
    })
  })

  describe('CIDR suffix validation', () => {
    it.each([
      ['1.1.0.0/7', 8, 29],
      ['1.1.0.0/30', 8, 29],
    ])(
      'rejects a suffix outside the default range: %s',
      (value, minCidrSuffix, maxCidrSuffix) => {
        expect(validateCidrBlock(value, { minCidrSuffix, maxCidrSuffix })).toBe(
          buildCidrSuffixInvalidMsg(minCidrSuffix, maxCidrSuffix)
        )
      }
    )

    it.each([
      ['1.1.0.0/8', 8, 29],
      ['1.1.0.0/29', 8, 29],
    ])('accepts a suffix at a default boundary: %s', (value) => {
      expect(validateCidrBlock(value)).toBe(true)
    })

    it.each([
      ['1.1.0.0/8', 9, 29],
      ['1.1.0.0/30', 9, 29],
    ])(
      'rejects a suffix outside a custom range: %s',
      (value, minCidrSuffix, maxCidrSuffix) => {
        expect(validateCidrBlock(value, { minCidrSuffix, maxCidrSuffix })).toBe(
          buildCidrSuffixInvalidMsg(minCidrSuffix, maxCidrSuffix)
        )
      }
    )

    it.each(['1.1.0.0/9', '1.1.0.0/10', '1.1.0.0/29'])(
      'accepts a suffix inside a custom range: %s',
      (value) => {
        expect(
          validateCidrBlock(value, {
            minCidrSuffix: 9,
            maxCidrSuffix: 29,
          })
        ).toBe(true)
      }
    )

    it('supports the full IPv4 suffix range', () => {
      expect(
        validateCidrBlock('0.0.0.0/0', {
          minCidrSuffix: 0,
          maxCidrSuffix: 32,
        })
      ).toBe(true)
      expect(
        validateCidrBlock('255.255.255.255/32', {
          minCidrSuffix: 0,
          maxCidrSuffix: 32,
        })
      ).toBe(true)
    })
  })

  describe('parent network validation', () => {
    it.each([
      ['1.1.0.0/15', '1.1.0.0/16'],
      ['1.2.0.0/16', '1.1.0.0/16'],
      ['1.2.0.0/17', '1.1.0.0/16'],
    ])(
      'rejects a block outside the parent network: %s in %s',
      (value, parentNetwork) => {
        expect(validateCidrBlock(value, { parentNetwork })).toContain(
          buildCidrIncorrectRangeMsg('1.1.0.0', '1.1.255.255')
        )
      }
    )

    it.each([
      ['1.1.0.0/16', '1.1.0.0/16'],
      ['1.1.0.0/17', '1.1.0.0/16'],
      ['1.1.110.234/16', '1.1.0.0/16'],
      ['1.1.110.234/17', '1.1.0.0/16'],
      ['10.128.0.0/28', '10.128.0.0/27'],
    ])(
      'accepts a block contained by the parent network: %s in %s',
      (value, parentNetwork) => {
        expect(validateCidrBlock(value, { parentNetwork })).toBe(true)
      }
    )

    it('rejects an invalid parent network', () => {
      expect(
        validateCidrBlock('10.128.0.0/24', {
          parentNetwork: 'not-a-network',
        })
      ).toBe(buildParentNetworkInvalidMsg('not-a-network'))
    })

    it('uses the block itself as the parent network when none is supplied', () => {
      expect(validateCidrBlock('10.128.0.0/24')).toBe(true)
    })
  })
})
