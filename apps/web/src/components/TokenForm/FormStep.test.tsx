import { FormProvider, useForm } from 'react-hook-form'
import { useProject } from 'src/services/hooks/project'
import { useRoles } from 'src/services/hooks/roles'
import { render } from 'tests-utils/custom-render'

import { FormStep } from './FormStep'
import type { TokenFormValues } from '.'

jest.mock('@tanstack/react-router', () => ({
  useNavigate: jest.fn(() => jest.fn()),
  useParams: jest.fn(),
  Link: ({ children, to, ...props }: any) => (
    <a
      href={to}
      {...props}
    >
      {children}
    </a>
  ),
}))

jest.mock('src/services/hooks/project', () => ({
  __esModule: true,
  useProject: jest.fn(),
}))

jest.mock('src/services/hooks/roles', () => ({
  useRoles: jest.fn(),
}))

const mockedUseProject = useProject as jest.MockedFunction<typeof useProject>
const mockedUseRoles = useRoles as jest.MockedFunction<typeof useRoles>

function FormStepWrapper() {
  const methods = useForm<TokenFormValues>({
    defaultValues: {},
  })

  return (
    <FormProvider {...methods}>
      <FormStep
        kind="project-api-token"
        mode="add"
        projectId={1}
      />
    </FormProvider>
  )
}

describe('TokenForm FormStep', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockedUseRoles.mockReturnValue({
      data: [],
      error: undefined,
      isError: false,
      isLoading: true,
      isValidating: false,
      mutate: jest.fn(),
      pageCount: 0,
    })
  })

  it('does not fetch roles with an empty urlSlug while the project is still loading', () => {
    mockedUseProject.mockReturnValue({
      data: undefined,
      isLoading: true,
    } as unknown as ReturnType<typeof useProject>)

    render(<FormStepWrapper />)

    expect(mockedUseRoles).toHaveBeenCalledWith({ urlSlug: undefined })
  })

  it('fetches roles with the real urlSlug once the project has loaded', () => {
    mockedUseProject.mockReturnValue({
      data: {
        organization: {
          url_slug: 'my-org',
        },
      },
      isLoading: false,
    } as unknown as ReturnType<typeof useProject>)

    render(<FormStepWrapper />)

    expect(mockedUseRoles).toHaveBeenCalledWith({ urlSlug: 'my-org' })
  })
})
