import React from 'react'
import { ErrorMessage, RingLoader } from '@devopness/ui-react'
import type { Icon } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor, getFont } from 'src/helpers/theme'
import type { Unwrap } from 'src/utils/type-guards'

import {
  CardContent,
  IconWrapper,
  LabelText,
  RadioGrid,
  StyledLabel,
} from './styled'

type CardRadioInputProps = Unwrap<
  Required<
    Pick<React.InputHTMLAttributes<HTMLInputElement>, 'name' | 'value'>
  > &
    Pick<React.InputHTMLAttributes<HTMLInputElement>, 'id'> & {
      icon:
        | Icon
        | Omit<string, Icon>
        | {
            name: Icon | Omit<string, Icon>
            color?: string
          }
      label: string
      inputProps?: Omit<
        React.InputHTMLAttributes<HTMLInputElement>,
        'id' | 'name' | 'type' | 'value'
      > & {
        ref?: React.Ref<HTMLInputElement>
      }
    }
>

const ICON_SIZE_IN_PX = 50

function CardRadioInput({
  icon,
  label,
  inputProps,
  ...props
}: CardRadioInputProps) {
  const inputId = props.id ?? String(props.value)

  return (
    <StyledLabel htmlFor={inputId}>
      <CardContent>
        <IconWrapper>
          {typeof icon === 'string' && (
            <>{iconLoader(icon as Icon, ICON_SIZE_IN_PX)}</>
          )}
          {typeof icon === 'object' && 'name' in icon && (
            <>{iconLoader(icon.name as Icon, ICON_SIZE_IN_PX, icon.color)}</>
          )}
          <input
            type="radio"
            id={inputId}
            style={{
              margin: '0.75rem',
              height: '0.875rem',
              ...inputProps?.style,
            }}
            {...props}
            {...inputProps}
          />
        </IconWrapper>
        <LabelText>{label}</LabelText>
      </CardContent>
    </StyledLabel>
  )
}

type RadioInputProps = Unwrap<
  Pick<CardRadioInputProps, 'name' | 'inputProps'> &
    Pick<React.HTMLAttributes<HTMLDivElement>, 'style'> & {
      data: Unwrap<
        Omit<CardRadioInputProps, 'name' | 'inputProps'> &
          Pick<
            NonNullable<CardRadioInputProps['inputProps']>,
            'defaultChecked' | 'checked' | 'disabled'
          >
      >[]
      isLoading?: boolean
      error?: React.ComponentPropsWithoutRef<typeof ErrorMessage>['error']
    }
>

const LOADING_ICON_SIZE = 60
const LOADING_ICON_SIZE_RATIO = 2

function RadioInput({
  data,
  style,
  isLoading,
  error,
  name,
  inputProps: sharedProps,
}: RadioInputProps) {
  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <RingLoader
          color={getColor('purple.800')}
          size={LOADING_ICON_SIZE / LOADING_ICON_SIZE_RATIO}
        />
      </div>
    )
  }

  return (
    <>
      <RadioGrid
        $hasError={Boolean(error)}
        style={style}
      >
        {data.map(({ defaultChecked, checked, disabled, ...props }, index) => {
          const isControlled =
            sharedProps?.checked !== undefined || checked !== undefined
          const resolvedChecked = sharedProps?.checked ?? checked
          return (
            <CardRadioInput
              key={`data_item_${index}`}
              name={name}
              inputProps={{
                ...sharedProps,
                ...(isControlled
                  ? { checked: Boolean(resolvedChecked) }
                  : {
                      defaultChecked:
                        sharedProps?.defaultChecked ?? defaultChecked,
                    }),
                disabled: sharedProps?.disabled ?? disabled,
              }}
              {...props}
            />
          )
        })}
      </RadioGrid>
      {Boolean(error) && (
        <div
          style={{
            fontFamily: getFont('roboto'),
          }}
        >
          <ErrorMessage error={error} />
        </div>
      )}
    </>
  )
}

export { CardRadioInput, RadioInput }
