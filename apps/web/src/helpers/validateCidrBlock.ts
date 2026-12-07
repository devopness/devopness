import { containsCidr, parseCidr } from 'cidr-tools'
// @ts-ignore - This package is not typed
import { stringifyIp } from 'ip-bigint'
import isCidr from 'is-cidr'

const incorrectCidrFormatMsg =
  'Invalid IP address range. Please use CIDR notation. Example: 10.123.0.0/26'
const buildCidrSuffixInvalidMsg = (min: number, max: number) =>
  `CIDR suffix must be a value between /${min} and /${max}`
const buildCidrIncorrectRangeMsg = (minimum: string, maximum: string) =>
  `CIDR block must be a value between ${minimum} and ${maximum} for the chosen cloud provider and network`
const buildParentNetworkInvalidMsg = (parentNetwork: string | null) =>
  `Parent network ${parentNetwork} is not valid`

type ValidateCidrBlockOptions = {
  parentNetwork?: string
  minCidrSuffix?: number
  maxCidrSuffix?: number
}

const validateCidrBlock = (
  value: string,
  {
    minCidrSuffix = 8,
    maxCidrSuffix = 29,
    parentNetwork,
  }: ValidateCidrBlockOptions = {}
) => {
  let block = null
  let parentNetworkParsed = null

  if (!isCidr.v4(value)) return incorrectCidrFormatMsg

  const cidrSuffix = Number(value.split('/')[1])
  if (cidrSuffix < minCidrSuffix || cidrSuffix > maxCidrSuffix) {
    return buildCidrSuffixInvalidMsg(minCidrSuffix, maxCidrSuffix)
  }

  try {
    block = parseCidr(value)
    parentNetworkParsed = parseCidr(parentNetwork || block.cidr)

    // @ts-ignore - This package is not typed
    const maximum = stringifyIp({
      number: parentNetworkParsed.end,
      version: 4,
    })
    // @ts-ignore - This package is not typed
    const minimum = stringifyIp({
      number: parentNetworkParsed.start,
      version: 4,
    })

    if (!containsCidr(parentNetworkParsed.cidr || block.cidr, block.cidr)) {
      return buildCidrIncorrectRangeMsg(minimum, maximum)
    }
  } catch {
    if (!block) return incorrectCidrFormatMsg

    if (!parentNetworkParsed) {
      return buildParentNetworkInvalidMsg(parentNetwork || block.cidr)
    }
  }

  return true
}

export {
  buildCidrIncorrectRangeMsg,
  buildCidrSuffixInvalidMsg,
  buildParentNetworkInvalidMsg,
  incorrectCidrFormatMsg,
  validateCidrBlock,
}
export type { ValidateCidrBlockOptions }
