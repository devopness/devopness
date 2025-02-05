import React from 'react'

import {
  Container,
  DetailViewSection,
  LineWrapper,
  Title,
  Paragraph,
  Label,
  Text,
} from './styled'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Link from 'src/components/Link'
import { ToggleContent } from 'src/components/ToggleContent'
import Tooltip from 'src/components/Tooltip'
import { EMPTY_CONTENT } from 'src/constants/content'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import type { IconType as Icon } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { QuestionIcon } from 'src/utils/QuestionIcon'
import { isDefined } from 'src/utils/type-guards'

type IconProps =
  | (Icon | Omit<string, Icon>)
  | {
      name: Omit<string, Icon>
      size?: number
      color?: string
      tooltip?: string
    }

/**
 * Generates a short unique identifier from a React node value and optional label.
 *
 * The ID is created by converting the string representation of the value (and label if provided)
 * to a 6-character base64 string with padding characters removed.
 *
 * @param value - The React node to generate an ID from. Can be a string, number, boolean,
 *                React element, array, or object with toString method.
 * @param label - Optional label to prepend to the value before generating the ID
 * @returns A 6-character string ID derived from the input value/label
 */
const getStringId = (value: React.ReactNode, label?: string) => {
  /**
   * Generates a short unique ID from a string by:
   * 1. Converting the string to base64 using `btoa()`
   * 2. Removing base64 padding characters (/, +, =)
   * 3. Taking first 6 characters of the result
   */
  const generateId = (str: string) =>
    btoa(str).replace(/[/+=]/g, '').slice(0, 6)

  const getValueString = (val: React.ReactNode) => {
    if (val === null || val === undefined) return ''
    if (
      typeof val === 'boolean' ||
      typeof val === 'number' ||
      typeof val === 'string'
    ) {
      return String(val)
    }
    if (React.isValidElement(val)) {
      // Recursively handle children to extract text
      return getValueString(val.props.children)
    }
    if (Array.isArray(val)) {
      return val.map((item): string => getValueString(item)).join('')
    }
    // Handle objects that might have a toString method, otherwise return empty string
    if (typeof val === 'object') {
      if (
        val &&
        'toString' in val &&
        typeof val.toString === 'function' &&
        val.toString !== Object.prototype.toString
      ) {
        return val.toString()
      }
      return ''
    }
    return ''
  }

  const valueStr = getValueString(value)
  const baseStr = label ? `${label}-${valueStr}` : valueStr
  return generateId(baseStr)
}

type DetailsContentProps = {
  label?: string
  value: React.ReactNode
  icon?: IconProps
  url?: string | React.ComponentPropsWithoutRef<typeof Link>
  isResourceUrl?: boolean
  copyToClipboard?: boolean
  hidden?: boolean
  tooltip?:
    | string
    | {
        label?: string
        value?: string
      }
  statusIcon?: IconProps
}

function DetailsContent({
  label,
  value,
  url,
  icon,
  copyToClipboard,
  hidden,
  isResourceUrl = false,
  statusIcon,
  tooltip,
}: DetailsContentProps) {
  const isBoolean = typeof value === 'boolean'
  const formattedValue = (() => {
    if (isBoolean) return value ? 'Yes' : 'No'
    return value
  })()

  return (
    <ConditionalWrapper
      condition={typeof tooltip === 'string'}
      wrapper={(children) => (
        <Tooltip title={typeof tooltip === 'string' ? tooltip : undefined}>
          {children}
        </Tooltip>
      )}
    >
      <Paragraph>
        {isDefined(label) && (
          <Label className="translate">
            {label}
            {typeof tooltip === 'object' && isDefined(tooltip.label) && (
              <Tooltip
                title={tooltip.label}
                placement="right-start"
                styles={{
                  color: getColor('white'),
                }}
                style={{
                  padding: '0 2px',
                  height: '16px',
                }}
              >
                <QuestionIcon />
              </Tooltip>
            )}
            {isBoolean ? '?' : ':'}
          </Label>
        )}
        {isDefined(icon) && (
          <ConditionalWrapper
            condition={
              typeof icon === 'object' &&
              'tooltip' in icon &&
              isDefined(icon.tooltip)
            }
            wrapper={(children) => (
              <Tooltip
                title={
                  typeof icon === 'object' && 'tooltip' in icon
                    ? (icon.tooltip ?? '')
                    : ''
                }
              >
                {children}
              </Tooltip>
            )}
          >
            {typeof icon === 'string' && <>{iconLoader(icon as Icon)}</>}
            {typeof icon === 'object' && 'name' in icon && (
              <>{iconLoader(icon.name as Icon, icon.size, icon.color)}</>
            )}
          </ConditionalWrapper>
        )}
        <ToggleContent
          isSensitiveContent={hidden}
          showWarning
        >
          {isDefined(url) ? (
            <Link
              target="_blank"
              style={{
                wordBreak: 'break-all',
                marginRight: 'auto',
              }}
              isExternalUrl={!isResourceUrl}
              to={typeof url === 'string' ? url : undefined}
              {...(typeof url === 'object' ? url : undefined)}
            >
              {value}
            </Link>
          ) : (
            <ConditionalWrapper
              condition={copyToClipboard && isDefined(formattedValue)}
              wrapper={(children) => (
                <CopyToClipboard id={getStringId(formattedValue, label)}>
                  {children}
                </CopyToClipboard>
              )}
            >
              <Text className="translate">
                {formattedValue ?? EMPTY_CONTENT}
              </Text>
            </ConditionalWrapper>
          )}
        </ToggleContent>
        {isDefined(statusIcon) && (
          <ConditionalWrapper
            condition={
              typeof statusIcon === 'object' &&
              'tooltip' in statusIcon &&
              isDefined(statusIcon.tooltip)
            }
            wrapper={(children) => (
              <Tooltip
                title={
                  typeof statusIcon === 'object' && 'tooltip' in statusIcon
                    ? (statusIcon.tooltip ?? '')
                    : ''
                }
              >
                {children}
              </Tooltip>
            )}
          >
            {typeof statusIcon === 'string' && (
              <>{iconLoader(statusIcon as Icon)}</>
            )}
            {typeof statusIcon === 'object' && 'name' in statusIcon && (
              <>
                {iconLoader(
                  statusIcon.name as Icon,
                  statusIcon.size,
                  statusIcon.color
                )}
              </>
            )}
          </ConditionalWrapper>
        )}

        {typeof tooltip === 'object' && isDefined(tooltip.value) && (
          <Tooltip
            title={tooltip.value}
            placement="right-start"
            styles={{
              color: getColor('white'),
            }}
            style={{
              padding: '0 2px',
              height: '16px',
            }}
          >
            <QuestionIcon />
          </Tooltip>
        )}
      </Paragraph>
    </ConditionalWrapper>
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
            <>
              <LineWrapper>
                <Title className="translate">{section.label}</Title>
              </LineWrapper>
              <div style={{ padding: '1rem 0' }} />
            </>
          )}
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            {section.items.map((item) => (
              <LineWrapper
                key={`row${item.label}`}
                className="translate"
              >
                <DetailsContent {...item} />
              </LineWrapper>
            ))}
          </div>
        </DetailViewSection>
      ))}
    </Container>
  )
}

export { ViewDetails, DetailsContent }
export type { Details, IconProps }
