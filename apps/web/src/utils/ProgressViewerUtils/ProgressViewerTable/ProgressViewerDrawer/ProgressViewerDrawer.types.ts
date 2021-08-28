import { SdkModels } from '@devopness/sdk-js'
import { CardProps } from 'src/components/Card'

export interface DrawerContainerProps {
  active: boolean
}

export interface RecentActionsProps extends CardProps {
  id: number
}

export interface ListCardsProps {
  recentActions: RecentActionsProps[]
}

export interface ActionRelationProps extends SdkModels.ActionRelation {
  resource: {
    type_human_readable: string
    data: {
      name: string
    }
  }
}
