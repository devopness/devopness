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
        className="translate"
        ref={register({
          validate: (value) => {
            const isValueEmpty = value === ''
            if (isValueEmpty && props.required) return 'This field is required!'
            if (isValueEmpty && !props.required) return true

            let block = null
            let parentNetwork = null
            const incorrectCidrFormatMsg =
              'Invalid IP address range. Please use CIDR notation. Example: 10.123.0.0/26'

            if (!isCidr.v4(value)) return incorrectCidrFormatMsg

            const cidrSuffix = value.split('/')[1]
            const cidrSuffixInvalidMsg = `CIDR suffix must be a value between /${minCidrSuffix} and /${maxCidrSuffix}`
            if (cidrSuffix < minCidrSuffix || cidrSuffix > maxCidrSuffix) {
              return cidrSuffixInvalidMsg
            }

            try {
              block = parse(value)
              parentNetwork = parse(props?.parentNetwork || block.cidr)

              const maximum = stringifyIp({
                number: parentNetwork.end,
                version: 4,
              })
              const minimum = stringifyIp({
                number: parentNetwork.start,
                version: 4,
              })
              const cidrIncorrectRangeMsg = `CIDR block must be a value between ${minimum} and ${maximum} for the chosen CSP`

              if (!contains(block.cidr, parentNetwork.cidr || block.cidr))
                return cidrIncorrectRangeMsg
            } catch (error) {
              if (!block) return incorrectCidrFormatMsg

              const parentNetworkInvalidMsg = `Parent network ${props?.parentNetwork} is not valid`
              if (!parentNetwork) return parentNetworkInvalidMsg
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

export { CidrBlock }
