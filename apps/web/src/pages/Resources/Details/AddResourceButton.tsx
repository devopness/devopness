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
      `This ${label.virtualHost.singular} DOES NOT have an active ${label.sslCertificate.singular}.` +
      `Click \`ADD ${label.sslCertificate.singular.toUpperCase()}\` link above to issue an ${label.sslCertificate.singular}.`,
  },
  'virtual-hosts': {
    icon: 'info',
    iconColor: getColor('tailwind.blue.500'),
    backgroundColor: getColor('tailwind.blue.100'),
    prefix: 'INFO:',
    content:
      `This ${label.application.singular} does not have ${label.virtualHost.plural}. ` +
      `Without a ${label.virtualHost.singular}, your ${label.application.singular} ` +
      `may not be publicly accessible. Click \`ADD ${label.virtualHost.singular.toUpperCase()}\` to ` +
      `add a ${label.virtualHost.singular} to this ${label.application.singular}.`,
  },
  daemons: {
    icon: 'info',
    iconColor: getColor('tailwind.blue.500'),
    backgroundColor: getColor('tailwind.blue.100'),
    prefix: 'INFO:',
    content:
      `This ${label.application.singular} does not have ${label.daemon.plural}. ` +
      `You may need a ${label.daemon.singular} to keep the ${label.application.singular} running and restart automatically. ` +
      `Click \`ADD ${label.daemon.singular.toUpperCase()}\` to ` +
      `add a ${label.daemon.singular} to this ${label.application.singular}.`,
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
