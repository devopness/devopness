import React from 'react'
import { Button } from '@devopness/ui-react'
import NavigationLink from 'src/components/NavigationLink'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { getColor } from 'src/helpers/theme'

function AddResourceButton(props: {
  resourceTypePlural: ResourceTypePlural
  disabled?: boolean
  url: string
}) {
  return (
    <ConditionalWrapper
      condition={!props.disabled}
      wrapper={(children) => (
        <NavigationLink
          to={props.url}
          style={{
            display: 'block',
            marginRight: 'auto',
          }}
          hideUnderline
          hideUnderlineOnHover
        >
          {children}
        </NavigationLink>
      )}
    >
      <Button
        noMargin
        noPadding
        typeSize="medium"
        buttonType="borderless"
        color={getColor('purple.800')}
        style={{
          alignItems: 'start',
          fontWeight: 500,
          height: 'auto',
          padding: '0 8px',
        }}
        disabled={props.disabled}
        noPointerEvents={!props.disabled}
      >
        {`+ add ${formatResourceTypePluralToHumanReadable(props.resourceTypePlural).toLowerCase()}`}
      </Button>
    </ConditionalWrapper>
  )
}

export { AddResourceButton }
