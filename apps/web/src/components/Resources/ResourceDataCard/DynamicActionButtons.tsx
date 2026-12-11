import { ActionButtons } from '@components/SubMenu'
import { ActionsContainer, Button, getColor } from '@devopness/ui-react'
import { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/typeGuards'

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
      {isDefined(actions?.run) && (
        <Button
          type="button"
          buttonType="outlinedSecondary"
          iconSize={18}
          typeSize="medium"
          onClick={() => navigateCallback('run', row)}
          disabled={!actions?.run || row.id === 0}
          icon="devopness"
        >
          run
        </Button>
      )}
      {isDefined(actions?.edit) && (
        <Button
          type="button"
          icon="edit"
          buttonType="borderless"
          typeSize="medium"
          onClick={() => navigateCallback('edit', row)}
          disabled={!actions?.edit || row.id === 0}
        >
          edit
        </Button>
      )}
      {isDefined(actions?.remove) && (
        <Button
          noPadding
          typeSize="medium"
          icon="delete"
          buttonType="borderless"
          color={getColor('red.500')}
          onClick={() => navigateCallback('remove', row)}
          disabled={!actions?.remove || row.id === 0}
          style={{ padding: '0 8px' }}
        >
          remove
        </Button>
      )}
      {isDefined(actions?.reject) && (
        <Button
          noPadding
          typeSize="medium"
          icon="delete"
          buttonType="borderless"
          color={getColor('red.500')}
          onClick={() => navigateCallback('reject', row)}
          disabled={!actions?.reject || row.id === 0}
          style={{ padding: '0 8px' }}
        >
          reject
        </Button>
      )}
      {isDefined(actions?.unlink) && (
        <Button
          noPadding
          typeSize="medium"
          icon="unlink"
          buttonType="borderless"
          color={getColor('red.500')}
          onClick={() => navigateCallback('unlink', row)}
          disabled={!actions?.unlink || row.id === 0}
          style={{ padding: '0 8px' }}
        >
          unlink
        </Button>
      )}
    </ActionsContainer>
  )
}
