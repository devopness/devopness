import React from 'react'
import { ErrorMessage, Label } from '@devopness/ui-react'
import type { InputProps } from '@devopness/ui-react'
import { containsCidr, parseCidr } from 'cidr-tools'
// @ts-ignore - This package is not typed
import { stringifyIp } from 'ip-bigint'
import isCidr from 'is-cidr'
import { useFormContext } from 'react-hook-form'

import { Container, InputText } from '../styled'

type CidrBlockProps = InputProps & {
  parentNetwork?: string
  minCidrSuffix?: number
  maxCidrSuffix?: number
}

const incorrectCidrFormatMsg =
  'Invalid IP address range. Please use CIDR notation. Example: 10.123.0.0/26'
const buildCidrSuffixInvalidMsg = (min: number, max: number) =>
  `CIDR suffix must be a value between /${min} and /${max}`
const buildCidrIncorrectRangeMsg = (minimum: string, maximum: string) =>
  `CIDR block must be a value between ${minimum} and ${maximum} for the chosen cloud provider and network`
const buildParentNetworkInvalidMsg = (parentNetwork: string | null) =>
  `Parent network ${parentNetwork} is not valid`
const CIDR_BLOCK_TEST_ID = 'cidr-block'

function CidrBlock({
  minCidrSuffix = 8,
  maxCidrSuffix = 29,
  parentNetwork,
  ...props
}: CidrBlockProps) {
  const { register, formState } = useFormContext()
  const error = (props?.name && formState.errors[props.name]) || props.error
  const hasError = Boolean(error)

  return (
    <Container>
      {props.labelProps && <Label {...props.labelProps} />}
      <InputText
        data-testid={CIDR_BLOCK_TEST_ID}
        className="translate"
        ref={register({
          required: props.required,
          validate: (value) => {
            let block = null
            let parentNetworkParsed = null

            if (!isCidr.v4(value)) return incorrectCidrFormatMsg

            const cidrSuffix = value.split('/')[1]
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

              if (
                !containsCidr(
                  parentNetworkParsed.cidr || block.cidr,
                  block.cidr
                )
              )
                return buildCidrIncorrectRangeMsg(minimum, maximum)
            } catch (error) {
              if (!block) return incorrectCidrFormatMsg

              if (!parentNetworkParsed)
                return buildParentNetworkInvalidMsg(parentNetwork || block.cidr)
            }
          },
        })}
        $hasError={hasError}
        {...props}
      />
      {hasError && <ErrorMessage error={error} />}
    </Container>
  )
}

export {
  CidrBlock as InputCidrBlock,
  incorrectCidrFormatMsg,
  buildCidrSuffixInvalidMsg,
  buildCidrIncorrectRangeMsg,
  buildParentNetworkInvalidMsg,
  CIDR_BLOCK_TEST_ID,
}
