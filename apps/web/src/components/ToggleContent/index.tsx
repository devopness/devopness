import React, { useState } from 'react'
import { Button } from '@devopness/ui-react'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

const DEFAULT_HIDDEN_CONTENT_PLACEHOLDER = '*****'

const DEFAULT_REVEAL_CONTENT_PROPS = {
  icon: 'eyeOpen',
  text: 'reveal value',
} as const satisfies NonNullable<
  ToggleContentProps['buttonProps']
>['revealContentProps']

const DEFAULT_HIDE_CONTENT_PROPS = {
  icon: 'eyeClosed',
  text: 'hide value',
} as const satisfies NonNullable<
  ToggleContentProps['buttonProps']
>['revealContentProps']

function WarningShowHiddenContent() {
  return (
    <div
      style={{
        paddingBottom: '0.625rem',
      }}
    >
      <ReviewContentComponent
        icon="cloudWarning"
        iconColor={getColor('amber.500')}
        backgroundColor={getColor('amber.150')}
        prefix="WARNING:"
        content={`
          You're now revealing values that may contain secret data!
        `}
      />
    </div>
  )
}

type ToggleContentButtonProps = React.ComponentPropsWithoutRef<
  typeof Button
> & {
  showContent?: boolean
  hideContentProps?: {
    text?: string
    icon?: IconType
  }
  revealContentProps?: {
    text?: string
    icon?: IconType
  }
}

function ToggleContentButton({
  children,
  showContent = false,
  hideContentProps,
  revealContentProps,
  ...props
}: ToggleContentButtonProps) {
  const buttonIcon =
    props.icon ??
    (showContent
      ? (hideContentProps?.icon ?? DEFAULT_HIDE_CONTENT_PROPS.icon)
      : (revealContentProps?.icon ?? DEFAULT_REVEAL_CONTENT_PROPS.icon))
  const buttonText = showContent
    ? (hideContentProps?.text ?? DEFAULT_HIDE_CONTENT_PROPS.text)
    : (revealContentProps?.text ?? DEFAULT_REVEAL_CONTENT_PROPS.text)

  return (
    <Button
      type="button"
      typeSize="auto"
      buttonType="borderless"
      noPadding
      {...props}
      icon={buttonIcon}
      style={{ padding: '0 8px', ...props.style }}
    >
      {buttonText}
    </Button>
  )
}

type ToggleContentProps = {
  isSensitiveContent?: boolean
  showWarning?: boolean
  hiddenContentPlaceholder?: React.ReactNode
  disableHiddenContentPlaceholder?: boolean
  containerProps?: React.HTMLAttributes<HTMLDivElement>
  buttonProps?: ToggleContentButtonProps
}

function ToggleContent({
  isSensitiveContent = false,
  showWarning = false,
  hiddenContentPlaceholder = DEFAULT_HIDDEN_CONTENT_PLACEHOLDER,
  disableHiddenContentPlaceholder = false,
  containerProps,
  buttonProps,
  children,
}: React.PropsWithChildren<ToggleContentProps>) {
  const [
    isContentVisible,
    setIsContentVisible,
  ] = useState(false)

  const showContent = isContentVisible || !isSensitiveContent

  return (
    <div
      {...containerProps}
      style={{
        display: 'flex',
        gap: '0.625rem',
        alignItems: 'start',
        flexDirection: 'column',
        ...containerProps?.style,
      }}
    >
      <ConditionalComponent condition={isSensitiveContent}>
        <ToggleContentButton
          {...buttonProps}
          showContent={isContentVisible}
          onClick={(event) => {
            setIsContentVisible((visible) => !visible)
            const onClick = buttonProps?.onClick ?? (() => null)
            onClick(event)
          }}
        />
      </ConditionalComponent>
      {showContent ? (
        <>
          <ConditionalComponent condition={isSensitiveContent && showWarning}>
            <WarningShowHiddenContent />
          </ConditionalComponent>
          {children}
        </>
      ) : (
        <ConditionalComponent
          condition={isSensitiveContent && !disableHiddenContentPlaceholder}
        >
          {hiddenContentPlaceholder}
        </ConditionalComponent>
      )}
    </div>
  )
}

export { ToggleContent, ToggleContentButton, WarningShowHiddenContent }
