/**
 * Resource and action-status color token mappings mirrored from apps/web for Storybook docs.
 * Kept in ui-react so the package does not depend on apps/web; update when web constants change.
 */

import { actionStatusToColor } from 'src/constants/action'

import type { Color } from './getColor'

const resourceThemeColors = {
  application: { icon: 'purple.800', background: 'purple.50' },
  cronjob: { icon: 'amber.800', background: 'orange.100' },
  daemon: { icon: 'cyan.800', background: 'stone.50' },
  environment: { icon: 'orange.600', background: 'orange.50' },
  'network-rule': { icon: 'orange.500', background: 'orange.10' },
  service: { icon: 'brown.400', background: 'brown.50' },
  server: { icon: 'blue.500', background: 'cyan.50' },
  'ssh-key': { icon: 'red.400', background: 'red.50' },
} as const satisfies Record<
  string,
  { readonly icon: Color; readonly background: Color }
>

type ActionStatusGroup =
  | 'pending / waiting'
  | 'skipped'
  | 'completed'
  | 'failed'
  | 'queued / in-progress'

const actionStatusThemeColors = {
  'pending / waiting': {
    icon: actionStatusToColor.pending,
    border: 'amber.300',
    statusTab: 'amber.150',
    cell: 'amber.10',
  },
  skipped: {
    icon: actionStatusToColor.skipped,
    border: 'purple.300',
    statusTab: 'indigo.100',
    cell: 'white',
  },
  completed: {
    icon: actionStatusToColor.completed,
    border: 'green.300',
    statusTab: 'green.200',
    cell: 'green.100',
  },
  failed: {
    icon: actionStatusToColor.failed,
    border: 'red.300',
    statusTab: 'red.200',
    cell: 'red.100',
  },
  'queued / in-progress': {
    icon: actionStatusToColor.queued,
    border: 'blue.400',
    statusTab: 'blue.300',
    cell: 'blue.100',
  },
} as const satisfies Record<
  ActionStatusGroup,
  {
    readonly icon: Color
    readonly border: Color
    readonly statusTab: Color
    readonly cell: Color
  }
>

export { actionStatusThemeColors, resourceThemeColors }
