import type { SdkModels } from '@devopness/sdk-js'

import { getActionMenuOperations, resolveResourceActions } from './action'

type SupportedOperations =
  SdkModels.ResourceTypeRelation['supported_operations']

const OPERATION_LABELS = {
  check_provisioned: 'Check Provisioned',
  connect: 'Connect',
  custom: 'Custom',
  delete: 'Delete',
  deploy: 'Deploy',
  get_status: 'Get Status',
  provision: 'Provision',
  reload: 'Reload',
  restart: 'Restart',
  rotate_key: 'Rotate Key',
  start: 'Start',
  stop: 'Stop',
}

type OperationName = keyof typeof OPERATION_LABELS

const toSupportedOperations = (operations: OperationName[]) =>
  operations.map((operation) => ({
    operation,
    operation_human_readable: OPERATION_LABELS[operation],
  })) as SupportedOperations

const INTERNAL_OPERATIONS: OperationName[] = [
  'check_provisioned',
  'connect',
  'custom',
  'delete',
  'provision',
]

describe('getActionMenuOperations', () => {
  it('returns the label and the URL segment of each action', () => {
    expect(
      getActionMenuOperations(toSupportedOperations(['deploy', 'get_status']))
    ).toEqual([
      { label: 'Deploy', name: 'deploy' },
      { label: 'Get Status', name: 'get-status' },
    ])
  })

  it('leaves out internal operations', () => {
    expect(
      getActionMenuOperations(toSupportedOperations(INTERNAL_OPERATIONS))
    ).toEqual([])
  })

  it('returns an empty list while the supported operations are unknown', () => {
    expect(getActionMenuOperations(undefined)).toEqual([])
  })
})

describe('resolveResourceActions', () => {
  it.each<
    [
      resourceTypePlural: string,
      operations: OperationName[],
      primaryAction: string | undefined,
      menuActions: string[] | undefined,
    ]
  >([
    ['networks', ['get_status'], 'Get Status', undefined],
    ['subnets', [], undefined, undefined],
    [
      'servers',
      ['deploy', 'get_status', 'restart', 'rotate_key', 'start', 'stop'],
      'Get Status',
      ['Deploy', 'Restart', 'Rotate Key', 'Start', 'Stop'],
    ],
    ['applications', ['deploy'], 'Deploy', undefined],
    ['virtual-hosts', ['deploy', 'get_status'], 'Deploy', ['Get Status']],
    ['ssl-certificates', ['deploy'], 'Deploy', undefined],
    [
      'daemons',
      ['deploy', 'get_status', 'restart', 'start', 'stop'],
      'Deploy',
      ['Get Status', 'Restart', 'Start', 'Stop'],
    ],
    [
      'services',
      ['deploy', 'get_status', 'reload', 'restart', 'start', 'stop'],
      'Deploy',
      ['Get Status', 'Reload', 'Restart', 'Start', 'Stop'],
    ],
    ['cronjobs', ['deploy'], 'Deploy', undefined],
    ['network-rules', ['deploy'], 'Deploy', undefined],
    ['ssh-keys', ['deploy'], 'Deploy', undefined],
  ])(
    'resolves the actions of %s',
    (resourceTypePlural, operations, primaryAction, menuActions) => {
      const resolved = resolveResourceActions(
        resourceTypePlural,
        toSupportedOperations([...INTERNAL_OPERATIONS, ...operations])
      )

      expect(resolved.primaryAction?.label).toBe(primaryAction)
      expect(resolved.menuActions?.map(({ label }) => label)).toEqual(
        menuActions
      )
    }
  )

  it('has no primary action when none of several actions is deploy', () => {
    expect(
      resolveResourceActions(
        'daemons',
        toSupportedOperations(['get_status', 'restart'])
      )
    ).toEqual({
      primaryAction: undefined,
      menuActions: [
        { label: 'Get Status', name: 'get-status' },
        { label: 'Restart', name: 'restart' },
      ],
    })
  })

  it('has no actions while the supported operations are unknown', () => {
    expect(resolveResourceActions('servers', undefined)).toEqual({
      primaryAction: undefined,
      menuActions: undefined,
    })
  })

  it('falls back to deploy when the configured action is not supported', () => {
    const { primaryAction, menuActions } = resolveResourceActions(
      'servers',
      toSupportedOperations(['deploy', 'restart'])
    )

    expect(primaryAction?.name).toBe('deploy')
    expect(menuActions?.map(({ name }) => name)).toEqual(['restart'])
  })
})
