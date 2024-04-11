import React, { useState } from 'react'

import {
  Container,
  DetailViewSection,
  LineWrapper,
  Title,
  Paragraph,
  Label,
  Text,
} from './styled'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Link from 'src/components/Link'
import { EMPTY_CONTENT } from 'src/constants/content'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { isDefined } from 'src/utils/type-guards'

type ToggleContentProps = {
  hidden?: boolean
}

const HIDDEN_CONTENT_PLACEHOLDER = '*****'

/**
 * TODO: refactor this in a separate ToggleContent component
 *
 * replace RepositoryStep toggle logic with this component
 *
 * @see {@link src/pages/Applications/Mutate/RepositoryStep.tsx:200 | RepositoryStep}
 */
function ToggleContent({
  hidden,
  children,
}: React.PropsWithChildren<ToggleContentProps>) {
  const [
    isContentVisible,
    setIsContentVisible,
  ] = useState(false)

  const showContent = isContentVisible || !hidden

  return (
    <div
      style={{
        display: 'flex',
        gap: '0.625rem',
        alignItems: 'start',
        flexDirection: 'column',
      }}
    >
      <ConditionalComponent condition={!!hidden}>
        <Button
          type="button"
          typeSize="medium"
          buttonType={ButtonType.OutlinedAuxiliary}
          style={{
            color: getColor('tailwind.gray.450'),
            borderColor: getColor('tailwind.gray.250'),
            backgroundColor: getColor('tailwind.gray.100'),
          }}
          onClick={() => {
            setIsContentVisible((visible) => !visible)
          }}
        >
          <>{isContentVisible ? 'Hide' : 'Reveal'} value</>
        </Button>
      </ConditionalComponent>
      {showContent ? children : HIDDEN_CONTENT_PLACEHOLDER}
    </div>
  )
}

type DetailsContentProps = {
  label: string
  value: string | number | boolean | null | undefined
  icon?: IconType
  url?: string
  copyToClipboard?: boolean
} & Pick<ToggleContentProps, 'hidden'>

function DetailsContent({
  label,
  value,
  url,
  icon,
  copyToClipboard,
  hidden,
}: DetailsContentProps) {
  const isBoolean = typeof value === 'boolean'
  const formattedValue = (() => {
    if (isBoolean) return value ? 'Yes' : 'No'
    return value
  })()

  return (
    <Paragraph>
      <Label className="translate">
        {label}
        {isBoolean ? '?' : ':'}
      </Label>
      {isDefined(icon) && <>{iconLoader(icon)}</>}
      <ToggleContent hidden={hidden}>
        {isDefined(url) ? (
          <Link
            target="_blank"
            style={{
              wordBreak: 'break-all',
            }}
            isExternalUrl
            to={url}
          >
            {value}
          </Link>
        ) : (
          <ConditionalWrapper
            condition={copyToClipboard}
            wrapper={(children) => (
              <CopyToClipboard index={`${label}_copy`}>
                {children}
              </CopyToClipboard>
            )}
          >
            <Text className="translate">{formattedValue ?? EMPTY_CONTENT}</Text>
          </ConditionalWrapper>
        )}
      </ToggleContent>
    </Paragraph>
  )
}

type ViewDetailsProps = {
  data: {
    label: string | undefined
    items: DetailsContentProps[]
  }[]
}

type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

function ViewDetails({ data }: ViewDetailsProps) {
  return (
    <Container>
      {data.map((section) => (
        <DetailViewSection
          key={
            section.label ??
            `details_undefined_section_${section.items.length}_items`
          }
        >
          {section.label && (
            <LineWrapper>
              <Title className="translate">{section.label}</Title>
            </LineWrapper>
          )}
          {section.items.map((item) => (
            <LineWrapper
              key={`row${item.label}`}
              className="translate"
            >
              <DetailsContent {...item} />
            </LineWrapper>
          ))}
        </DetailViewSection>
      ))}
    </Container>
  )
}

export { ViewDetails }
export type { Details }
