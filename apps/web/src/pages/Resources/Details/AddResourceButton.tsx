import React from 'react'

import Button, { ButtonType } from 'src/components/Button'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import Link from 'src/components/Link'
import Tooltip from 'src/components/Tooltip'
import {
  formatResourceTypePluralToHumanReadable,
  resourceTypeHumanReadable as label,
} from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { getColor } from 'src/helpers/theme'
import { isObjectKeyValidator } from 'src/utils/type-guards'

const WARNING_CONTENT = {
  'ssl-certificates': {
    icon: 'warningCloud',
    iconColor: getColor('tailwind.yellow.600'),
    backgroundColor: getColor('tailwind.yellow.200'),
    prefix: 'WARNING:',
    content:
      `This ${label.virtualHost} DOES NOT have an active ${label.sslCertificate}.` +
      `Click \`ADD ${label.sslCertificate.toUpperCase()}\` link above to issue an ${label.sslCertificate}.`,
  },
  'virtual-hosts': {
    icon: 'info',
    iconColor: getColor('tailwind.blue.500'),
    backgroundColor: getColor('tailwind.blue.100'),
    prefix: 'INFO:',
    content:
      `This ${label.application} does not have ${label.virtualHosts}. ` +
      `Without a ${label.virtualHost}, your ${label.application} ` +
      `may not be publicly accessible. Click \`ADD ${label.virtualHost.toUpperCase()}\` to ` +
      `add a ${label.virtualHost} to this ${label.application}.`,
  },
  daemons: {
    icon: 'info',
    iconColor: getColor('tailwind.blue.500'),
    backgroundColor: getColor('tailwind.blue.100'),
    prefix: 'INFO:',
    content:
      `This ${label.application} does not have ${label.daemons}. ` +
      `You may need a ${label.daemon} to keep the ${label.application} running and restart automatically. ` +
      `Click \`ADD ${label.daemon.toUpperCase()}\` to ` +
      `add a ${label.daemon} to this ${label.application}.`,
  },
} as const satisfies {
  [resourceType in ResourceTypePlural]?: React.ComponentPropsWithoutRef<
    typeof ReviewContentComponent
  >
}

function AddResourceButton(props: {
  resourceTypePlural: ResourceTypePlural
  disabled?: boolean
  disabledTooltip?: string
  url: string
}) {
  return (
    <>
      <ConditionalWrapper
        condition={props.disabled}
        wrapper={(children) => (
          <Tooltip title={props.disabledTooltip ?? ''}>{children}</Tooltip>
        )}
      >
        <ConditionalWrapper
          condition={!props.disabled}
          wrapper={(children) => (
            <Link
              to={props.url}
              style={{ display: 'block', marginRight: 'auto' }}
              hideUnderline
              hideUnderlineOnHover
            >
              {children}
            </Link>
          )}
        >
          <Button
            noMargin
            noPadding
            typeSize="medium"
            buttonType={ButtonType.Borderless}
            color={getColor('tailwind.purple.500')}
            style={{
              alignItems: 'start',
              fontWeight: 500,
              height: 'auto',
            }}
            disabled={props.disabled}
            noPointerEvents={!props.disabled}
          >
            {`+ add ${formatResourceTypePluralToHumanReadable(props.resourceTypePlural).toLowerCase()}`}
          </Button>
        </ConditionalWrapper>
      </ConditionalWrapper>
      {!props.disabled &&
        isObjectKeyValidator(WARNING_CONTENT)(props.resourceTypePlural) && (
          <>
            <div style={{ height: '1rem' }} />
            <ReviewContentComponent
              {...WARNING_CONTENT[props.resourceTypePlural]}
            />
          </>
        )}
    </>
  )
}

export { AddResourceButton }
