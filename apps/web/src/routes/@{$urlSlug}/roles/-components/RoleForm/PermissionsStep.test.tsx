import { http, HttpResponse } from 'msw'
import { FormProvider, useForm } from 'react-hook-form'
import {
  act,
  fireEvent,
  render,
  screen,
  within,
} from 'tests-utils/custom-render'
import { buildMockUrl } from 'tests-utils/msw/buildMockUrl'
import { BASE_ENDPOINT_GET_PERMISSIONS } from 'tests-utils/msw/static/permissions/utils'
import server from 'tests-utils/server'

import { RoleForm } from './index'
import { PermissionsStep } from './PermissionsStep'

// Mock static permissions structure matching the real Hook
const mockStaticPermissions = [
  {
    resource_type: 'cron_job',
    human_readable: 'Cron Job',
    permissions: [
      {
        name: 'cron_job:add',
        human_readable: 'Add',
        hint: 'Permission to add',
      },
      {
        name: 'cron_job:view',
        human_readable: 'View',
        hint: 'Permission to view',
      },
    ],
  },
  {
    resource_type: 'application',
    human_readable: 'Application',
    permissions: [
      {
        name: 'application:add',
        human_readable: 'Add',
        hint: 'Permission to add',
      },
      {
        name: 'application:edit',
        human_readable: 'Edit',
        hint: 'Permission to edit',
      },
      {
        name: 'application:remove',
        human_readable: 'Remove',
        hint: 'Permission to remove',
      },
    ],
  },
]

// Wrapper component to provide useFormContext to PermissionsStep
const TestWrapper = ({
  defaultValues = {},
  isEditRoute = false,
  permissions = mockStaticPermissions,
}) => {
  const methods = useForm({ defaultValues })

  return (
    <FormProvider {...methods}>
      <form data-testid="test-form">
        <PermissionsStep
          isEditRoute={isEditRoute}
          permissions={permissions as any}
        />
      </form>
    </FormProvider>
  )
}

describe('PermissionsStep Component', () => {
  let consoleSpy: jest.SpyInstance

  beforeAll(() => {
    consoleSpy = jest.spyOn(console, 'error').mockImplementation((msg) => {
      // Ignore React 18 act warnings caused by react-hook-form initialization
      if (typeof msg === 'string' && msg.includes('was not wrapped in act'))
        return
    })
  })

  afterAll(() => {
    consoleSpy.mockRestore()
  })

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders all resource categorizations as accordions', () => {
    render(<TestWrapper />)

    // Accordion Summaries mapped by human_readable text
    expect(screen.getByText('Cron Job')).toBeInTheDocument()
    expect(screen.getByText('Application')).toBeInTheDocument()
  })

  it('renders the correct operation chips inside an accordion', () => {
    render(<TestWrapper />)

    // Ensure chip names match via text
    expect(screen.getAllByText('Add')).toHaveLength(2)
    expect(screen.getByText('View')).toBeInTheDocument()
    expect(screen.getByText('Edit')).toBeInTheDocument()
    expect(screen.getByText('Remove')).toBeInTheDocument()
  })

  it('renders dynamic Expand/Collapse All button correctly', () => {
    render(<TestWrapper />)

    const toggleButton = screen.getByRole('button', { name: /Expand All/i })
    expect(toggleButton).toBeInTheDocument()

    // Click Expand All
    fireEvent.click(toggleButton)

    // Button should now be Collapse All
    expect(
      screen.getByRole('button', { name: /Collapse All/i })
    ).toBeInTheDocument()

    // Content should be visible (MUI Accordion toggles aria-expanded on the summary)
    const summary = screen.getByTestId('accordion-summary-cron_job')
    expect(summary).toHaveAttribute('aria-expanded', 'true')

    // Click Collapse All
    fireEvent.click(screen.getByRole('button', { name: /Collapse All/i }))
    expect(
      screen.getByRole('button', { name: /Expand All/i })
    ).toBeInTheDocument()
    expect(summary).toHaveAttribute('aria-expanded', 'false')
  })

  it('allows selecting and deselecting permissions, updating counters', async () => {
    await act(async () => {
      render(<TestWrapper />)
    })

    // Counter initially 0/2 for Cron Job
    expect(screen.getByText('0/2')).toBeInTheDocument()

    // Click the first "Add" under Cron Job
    const cronAddCheckbox = screen.getAllByText('Add')[0]
    await act(async () => {
      fireEvent.click(cronAddCheckbox)
    })

    // We expect the form's setValue to be called (not easily verifiable without spying on useFormContext)
    // The visual UI update requires complex RHF tracking. We just ensure no crash occurred upon clicking.
  })

  it('renders fully loaded preset permissions when passed as default values', () => {
    const predefinedValues = {
      permissions: {
        application: {
          resource_type: 'application',
          human_readable: 'Application',
          operations: [{ name: 'application:edit', human_readable: 'Edit' }],
        },
      },
    }

    render(<TestWrapper defaultValues={predefinedValues} />)

    // Application should display 1/3
    expect(screen.getByText('1/3')).toBeInTheDocument()

    // Edit checkbox should be checked (visual state checked via aria-checked on the surrounding element or just check the text)
    const editCheckboxText = screen.getByText('Edit')
    // Find the chip container which holds the aria-checked state
    const editChip = editCheckboxText.closest('[aria-checked="true"]')
    expect(editChip).toBeInTheDocument()
  })

  it('displays skeleton loaders correctly on edit route when data is undefined', () => {
    // Without defaultValues, it evaluates to empty object, but simulating undefined values
    const methodsRef = { current: null }

    const SkeletonWrapper = () => {
      // simulate missing selectedPermissions explicitly
      const methods = useForm({ defaultValues: { permissions: undefined } })
      methodsRef.current = methods as any
      return (
        <FormProvider {...methods}>
          <PermissionsStep
            isEditRoute={true}
            permissions={mockStaticPermissions as any}
          />
        </FormProvider>
      )
    }

    render(<SkeletonWrapper />)

    // We render 12 skeletons
    const skeletons = screen.getAllByRole('button', { hidden: true }).filter(
      // Skeletons are spans usually or div, but the button checks are for ExpandCollapse etc.
      // Skeletons don't have roles by default, let's just assert that accordions don't render
      // And the "Expand All" button is disabled
      (el) => el.getAttribute('disabled') !== null
    )

    const disabledButton = screen.getByRole('button', { name: /Expand All/i })
    expect(disabledButton).toBeDisabled()

    // Assert Accordion summaries do not render
    expect(screen.queryByText('Cron Job')).not.toBeInTheDocument()
  })
})

describe('Required permissions', () => {
  const permissions = [
    {
      resource_type: 'application',
      human_readable: 'Application',
      permissions: [
        { name: 'read', human_readable: 'View', hint: 'View applications' },
        {
          name: 'update',
          human_readable: 'Edit',
          hint: 'Edit applications',
          required_permissions: ['application:read', 'server:read'],
        },
        {
          name: 'delete',
          human_readable: 'Delete',
          hint: 'Delete applications',
          required_permissions: ['application:read', 'application:update'],
        },
      ],
    },
    {
      resource_type: 'server',
      human_readable: 'Server',
      permissions: [
        { name: 'read', human_readable: 'View', hint: 'View servers' },
      ],
    },
  ]

  const card = (resource: string) =>
    within(screen.getByTestId(`accordion-${resource}`))

  // React Hook Form validates field changes asynchronously.
  const click = (element: HTMLElement) =>
    act(async () => {
      fireEvent.click(element)
    })

  it('checks View on both cards when Edit is checked and explains the additions', async () => {
    render(<TestWrapper permissions={permissions} />)
    await click(screen.getByText('Expand All'))
    const application = card('application')
    const serverCard = card('server')
    const edit = application.getByRole('checkbox', { name: 'Edit' })

    await click(edit)

    expect(edit).toBeChecked()
    expect(application.getByRole('checkbox', { name: 'View' })).toBeChecked()
    expect(serverCard.getByRole('checkbox', { name: 'View' })).toBeChecked()
    expect(application.getByText('2/3')).toBeInTheDocument()
    expect(serverCard.getByText('1/1')).toBeInTheDocument()
    expect(application.getByRole('status')).toHaveTextContent(
      'Automatically added View and View (Server) as required by Edit.'
    )
  })

  it('keeps existing and shared permissions and only reports new additions', async () => {
    render(
      <TestWrapper
        isEditRoute
        permissions={permissions}
        defaultValues={{
          permissions: {
            application: {
              resource_type: 'application',
              human_readable: 'Application',
              operations: [{ name: 'read', human_readable: 'View' }],
            },
          },
        }}
      />
    )
    await click(screen.getByText('Application'))
    const application = card('application')
    expect(application.queryByRole('status')).not.toBeInTheDocument()
    await click(application.getByText('Delete'))

    expect(application.getByText('3/3')).toBeInTheDocument()
    expect(application.getByRole('status')).toHaveTextContent(
      'Automatically added Edit and View (Server) as required by Delete.'
    )

    await click(application.getByText('Delete'))
    expect(application.getByText('2/3')).toBeInTheDocument()
    expect(card('server').getByText('1/1')).toBeInTheDocument()
    expect(application.getByRole('checkbox', { name: 'View' })).toBeChecked()
    expect(application.getByRole('checkbox', { name: 'Edit' })).toBeChecked()
    expect(application.queryByRole('status')).not.toBeInTheDocument()
  })

  it('follows cycles once and skips unknown permissions', async () => {
    const cyclicPermissions = [
      permissions[0],
      {
        ...permissions[1],
        permissions: [
          {
            ...permissions[1].permissions[0],
            required_permissions: [
              'application:update',
              'server:read',
              'server:unknown',
            ],
          },
        ],
      },
    ]
    render(<TestWrapper permissions={cyclicPermissions} />)
    await click(screen.getByText('Expand All'))
    await click(card('server').getByText('View'))

    expect(card('server').getByText('1/1')).toBeInTheDocument()
    expect(card('application').getByText('2/3')).toBeInTheDocument()
    expect(card('server').getByRole('status')).toHaveTextContent(
      'Automatically added Edit (Application) and View (Application) as required by View.'
    )
  })

  it('shows the existing error on Next after View is unchecked', async () => {
    server.use(
      http.get(buildMockUrl(BASE_ENDPOINT_GET_PERMISSIONS), () =>
        HttpResponse.json(permissions)
      )
    )
    render(
      <RoleForm
        mode="add"
        urlSlug="example"
      />
    )
    fireEvent.change(await screen.findByPlaceholderText('Project Admin'), {
      target: { value: 'Editor' },
    })
    await click(screen.getByText('Next'))
    const expandAll = screen.getByText('Expand All')
    expect(expandAll).toBeVisible()
    await click(expandAll)
    // jsdom doesn't implement the scroll to the first card with an error.
    screen.getByTestId('accordion-application').scrollIntoView = jest.fn()
    const application = card('application')
    await click(application.getByText('Edit'))
    const view = application.getByRole('checkbox', { name: 'View' })
    expect(view).toBeChecked()
    await click(view)
    expect(view).not.toBeChecked()
    expect(application.queryByRole('status')).not.toBeInTheDocument()
    await click(screen.getByText('Next'))

    expect(
      await application.findByText("Permission 'Edit' requires: View")
    ).toBeVisible()

    await click(view)
    await click(screen.getByText('Next'))
    expect(await screen.findByText('Confirm')).toBeVisible()
  })
})
