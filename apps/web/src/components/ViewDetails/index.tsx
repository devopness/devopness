import React from 'react'
import { CopyToClipboard, ToggleContent, Tooltip } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import uniqueId from 'lodash/uniqueId'
import NavigationLink from 'src/components/NavigationLink'
import { EMPTY_CONTENT } from 'src/constants/content'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import type { IconType as Icon } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { getTextContent } from 'src/utils/getTextContent'
import { QuestionIcon } from 'src/utils/QuestionIcon'
import { isDefined } from 'src/utils/type-guards'

import {
  Container,
  DetailViewSection,
  Label,
  LineWrapper,
  Paragraph,
  Text,
  Title,
} from './styled'

type IconProps =
  | (Icon | Omit<string, Icon>)
  | {
      name: Omit<string, Icon>
      size?: number
      color?: string
      tooltip?: string
    }

type DetailsContentProps = {
  label?: string
  value: React.ReactNode
  icon?: IconProps
  url?: string | React.ComponentPropsWithoutRef<typeof NavigationLink>
  isResourceUrl?: boolean
  copyToClipboard?: boolean
  hidden?: boolean
  /**
   * When true, long text will show an ellipsis
   * when it overflows the container and show
   * full content in tooltip on hover
   * @default false
   */
  disableTextWrap?: boolean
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
  disableTextWrap = false,
}: DetailsContentProps) {
  const isMobile = useMediaQuery('(max-width:600px)')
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
            {typeof tooltip === 'object' &&
              isDefined(tooltip.label) &&
              !isMobile && (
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
          containerProps={{
            style: {
              width: '100%',
            },
          }}
          buttonProps={{
            style: { padding: '0 8px' },
          }}
        >
          {isDefined(url) ? (
            <NavigationLink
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
            </NavigationLink>
          ) : (
            <ConditionalWrapper
              condition={copyToClipboard && isDefined(formattedValue)}
              wrapper={(children) => (
                <CopyToClipboard
                  id={uniqueId(label)}
                  alwaysVisible={isMobile}
                >
                  {children}
                </CopyToClipboard>
              )}
            >
              <Tooltip
                title={getTextContent(formattedValue)}
                enableOnlyWithEllipsisPoints
              >
                <Text
                  className="translate"
                  style={
                    disableTextWrap
                      ? {
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }
                      : undefined
                  }
                >
                  {formattedValue ?? EMPTY_CONTENT}
                </Text>
              </Tooltip>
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

        {typeof tooltip === 'object' &&
          isDefined(tooltip.value) &&
          !isMobile && (
            <Tooltip
              title={tooltip.value}
              placement="right-start"
              styles={{
                color: getColor('white'),
              }}
              style={{
                padding: '0 2px',
                height: '16px',
                overflow: 'visible',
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
  fullWidth?: boolean
}

type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

function ViewDetails({ data, fullWidth }: ViewDetailsProps) {
  return (
    <Container $fullWidth={fullWidth}>
      {data.map((section) => (
        <DetailViewSection
          $fullWidth={fullWidth}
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
              <div
                style={{
                  padding: '1rem 0',
                }}
              />
            </>
          )}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
            }}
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

export { DetailsContent, ViewDetails }
export type { Details, IconProps }
