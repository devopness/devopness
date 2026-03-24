import { ActionButtons } from '@components/SubMenu'
import { Button, getColor } from '@devopness/ui-react'
import { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

import { ActionsContainer } from './styled'

interface ActionButtonsProps {
  actions: ResourceSummaryTableProps['actions']
  navigateCallback: ResourceSummaryTableProps['navigateCallback']
  row: ResourceSummaryTableProps['data'][0]
  pathname: string
}

export function DynamicActionButtons({
  actions,
  navigateCallback,
  row,
  pathname,
}: ActionButtonsProps) {
  return (
    <ActionsContainer>
      {isDefined(actions?.deploy) && (
        <Button
          type="button"
          typeSize="medium"
          noMargin
          onClick={() => navigateCallback('deploy', row)}
          disabled={!actions?.deploy || row.id === 0}
        >
          deploy
        </Button>
      )}
      {isDefined(actions?.accept) && (
        <Button
          type="button"
          typeSize="medium"
          onClick={() => navigateCallback('accept', row)}
          disabled={!actions?.accept || row.id === 0}
        >
          accept
        </Button>
      )}
      {isDefined(actions?.actions) && (
        <ActionButtons
          navigateUrl={(operation: any) =>
            joinPaths([
              pathname as '/',
              String(row.id) as ':resourceId',
              operation as '/',
            ])
          }
          actions={{
            enable: true,
            operations: actions?.actions,
          }}
        />
      )}
      {isDefined(actions?.remove) && (
        <Button
          noMargin
          noPadding
          typeSize="medium"
          icon="delete"
          buttonType="borderless"
          color={getColor('red.500')}
          onClick={() => navigateCallback('remove', row)}
          disabled={!actions?.remove || row.id === 0}
        >
          remove
        </Button>
      )}
      {isDefined(actions?.reject) && (
        <Button
          noMargin
          noPadding
          typeSize="medium"
          icon="delete"
          buttonType="borderless"
          color={getColor('red.500')}
          onClick={() => navigateCallback('reject', row)}
          disabled={!actions?.reject || row.id === 0}
        >
          reject
        </Button>
      )}
    </ActionsContainer>
  )
}
