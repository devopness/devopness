import React from 'react'

import Button, { ButtonType } from 'src/components/Button'
import Link from 'src/components/Link'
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
        color={getColor('purple.800')}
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
  )
}

export { AddResourceButton }
