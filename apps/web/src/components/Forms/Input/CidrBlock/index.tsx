import React from 'react'
import { useFormContext } from 'react-hook-form'

import isCidr from 'is-cidr'
import { contains, parse } from 'cidr-tools'
// @ts-ignore - This package is not typed
import { stringifyIp } from 'ip-bigint'

import { Label } from '../../'
import { Container, InputText } from '../styled'
import ErrorMessageComponent from 'src/components/ErrorMessage'

import type { InputProps } from '..'

type CidrBlockProps = InputProps & {
  parentNetwork?: string
  minCidrSuffix?: number
  maxCidrSuffix?: number
}

const requiredMsg = 'This field is required!'
const incorrectCidrFormatMsg =
  'Invalid IP address range. Please use CIDR notation. Example: 10.123.0.0/26'
const buildCidrSuffixInvalidMsg = (min: number, max: number) =>
  `CIDR suffix must be a value between /${min} and /${max}`
const buildCidrIncorrectRangeMsg = (minimum: string, maximum: string) =>
  `CIDR block must be a value between ${minimum} and ${maximum} for the chosen CSP`
const buildParentNetworkInvalidMsg = (parentNetwork: string | null) =>
  `Parent network ${parentNetwork} is not valid`
const CIDR_BLOCK_TEST_ID = 'cidr-block'

function CidrBlock({
  minCidrSuffix = 8,
  maxCidrSuffix = 29,
  ...props
}: CidrBlockProps) {
  const { register, formState } = useFormContext()
  const error = (props?.name && formState.errors[props.name]) || props.error
  const hasError = Boolean(error)

  return (
    <Container>
      {props.label && <Label {...props.label} />}
      <InputText
        data-testid={CIDR_BLOCK_TEST_ID}
        className="translate"
        ref={register({
          validate: (value) => {
            const isValueEmpty = value === ''
            if (isValueEmpty && props.required) return requiredMsg
            if (isValueEmpty && !props.required) return true

            let block = null
            let parentNetwork = null

            if (!isCidr.v4(value)) return incorrectCidrFormatMsg

            const cidrSuffix = value.split('/')[1]
            if (cidrSuffix < minCidrSuffix || cidrSuffix > maxCidrSuffix) {
              return buildCidrSuffixInvalidMsg(minCidrSuffix, maxCidrSuffix)
            }

            try {
              block = parse(value)
              parentNetwork = parse(props?.parentNetwork || block.cidr)

              // @ts-ignore - This package is not typed
              const maximum = stringifyIp({
                number: parentNetwork.end,
                version: 4,
              })
              // @ts-ignore - This package is not typed
              const minimum = stringifyIp({
                number: parentNetwork.start,
                version: 4,
              })

              if (!contains(parentNetwork.cidr || block.cidr, block.cidr))
                return buildCidrIncorrectRangeMsg(minimum, maximum)
            } catch (error) {
              if (!block) return incorrectCidrFormatMsg

              if (!parentNetwork)
                return buildParentNetworkInvalidMsg(
                  props.parentNetwork || block.cidr
                )
            }
          },
        })}
        hasError={hasError}
        {...props}
      />
      {hasError && <ErrorMessageComponent error={error} />}
    </Container>
  )
}

export {
  CidrBlock as InputCidrBlock,
  requiredMsg,
  incorrectCidrFormatMsg,
  buildCidrSuffixInvalidMsg,
  buildCidrIncorrectRangeMsg,
  buildParentNetworkInvalidMsg,
  CIDR_BLOCK_TEST_ID,
}
