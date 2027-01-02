import type { SdkModels } from '@devopness/sdk-js'
import { delay, http, HttpResponse } from 'msw'
import { SWRConfig } from 'swr'
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from 'tests-utils/custom-render'
import { buildMockUrl } from 'tests-utils/msw/buildMockUrl'
import server from 'tests-utils/server'

import { RunPipelineForm } from '.'

const LAST_COMMIT_HASH = '7ff09b0f2ed07625222f689d1afc29aa322b03a2'

const branches = ['alpha', 'main', 'staging'].map((name) => ({
  name,
  commit: { hash: `${name}-hash`, message: `${name} message` },
}))
const tags = ['v2.0.0', 'v1.0.0'].map((name) => ({
  name,
  commit: { hash: `${name}-hash` },
}))

type SetupProps = {
  lastDeployment?: Pick<
    SdkModels.ActionDeploymentContent,
    'source_type' | 'source_ref'
  >
  repositoryTags?: typeof tags
  slowRequest?: 'pipelines' | 'repository'
}

const setup = async ({
  lastDeployment,
  repositoryTags = tags,
  slowRequest = 'repository',
}: SetupProps) => {
  const onRepositoryRequest = jest.fn()
  const onDeploy = jest.fn()

  server.use(
    http.get(buildMockUrl('static/resource-types'), () =>
      HttpResponse.json([
        {
          resource_type: 'application',
          can_be_child_of: [],
          can_be_parent_of: [],
          supported_operations: [
            {
              operation: 'deploy',
              pipeline_settings: {
                is_user_managed: true,
                variables: [{ name: 'source_ref' }],
              },
            },
          ],
        },
      ])
    ),
    http.get(buildMockUrl('applications/:id'), () =>
      HttpResponse.json({
        id: 3,
        name: 'my-app',
        default_branch: 'main',
        repository_owner: 'owner',
        repository_name: 'repo',
        credential: { id: 1 },
        last_deployments: {
          live: lastDeployment
            ? {
                action_data: {
                  commit: { hash: 'last-deployed-hash' },
                  deployment: lastDeployment,
                },
              }
            : null,
        },
      })
    ),
    http.get(
      buildMockUrl('credentials/:id/repositories/:owner/:name'),
      async () => {
        if (slowRequest === 'repository') await delay(200)
        onRepositoryRequest()

        return HttpResponse.json({
          name: 'repo',
          branches,
          tags: repositoryTags,
        })
      }
    ),
    http.get(buildMockUrl('pipelines/application/:id'), async () => {
      if (slowRequest === 'pipelines') await delay(200)

      return HttpResponse.json([
        {
          id: 7,
          name: 'Default',
          operation: 'deploy',
          operation_human_readable: 'Deploy',
        },
      ])
    }),
    http.post(buildMockUrl('pipelines/:id/actions'), async ({ request }) => {
      onDeploy(await request.json())

      return new HttpResponse(null, { status: 204 })
    })
  )

  const { user } = render(
    // A separate cache makes every test send its own requests
    <SWRConfig
      value={{
        provider: () => new Map(),
        dedupingInterval: 0,
        focusThrottleInterval: 0,
      }}
    >
      <RunPipelineForm
        projectId={1}
        environmentId={2}
        resourceTypePlural="applications"
        resourceId={3}
        operationName="deploy"
        resourceDetailsUrl="/"
      />
    </SWRConfig>
  )

  await screen.findByLabelText('source_type')
  await waitFor(() => {
    expect(onRepositoryRequest).toHaveBeenCalled()
  })
  // Let the form render the repository before the test uses it
  await act(() => delay(50))

  const deploy = async () => {
    await user.click(screen.getByRole('button', { name: /next/i }))
    await user.click(await screen.findByRole('button', { name: /^deploy$/i }))
    await waitFor(() => {
      expect(onDeploy).toHaveBeenCalledTimes(1)
    })

    return onDeploy.mock.calls[0][0]
  }

  return { deploy, onRepositoryRequest, user }
}

describe('RunPipelineForm', () => {
  describe.each(['repository', 'pipelines'] as const)(
    'when the %s request is the last to finish',
    (slowRequest) => {
      it.each([
        { source_type: 'branch', source_ref: 'staging' },
        { source_type: 'tag', source_ref: 'v1.0.0' },
        { source_type: 'commit', source_ref: LAST_COMMIT_HASH },
      ] as const)(
        'deploys the last deployed $source_type by default',
        async (lastDeployment) => {
          const { deploy } = await setup({ lastDeployment, slowRequest })

          expect(await deploy()).toMatchObject(lastDeployment)
        }
      )

      it('deploys the default branch when there is no previous deployment', async () => {
        const { deploy } = await setup({ slowRequest })

        expect(await deploy()).toMatchObject({
          source_type: 'branch',
          source_ref: 'main',
        })
      })
    }
  )

  it('keeps Branch selected when the last deployed tag was deleted', async () => {
    await setup({
      lastDeployment: { source_type: 'tag', source_ref: 'v0.1.0' },
    })

    expect(screen.getAllByText('Branch')).not.toHaveLength(0)
    expect(screen.queryByText('Tag')).not.toBeInTheDocument()
  })

  it('keeps the source type picked by the user when they return to the browser tab', async () => {
    const { onRepositoryRequest, user } = await setup({
      lastDeployment: { source_type: 'branch', source_ref: 'staging' },
      repositoryTags: [],
    })

    await user.click(screen.getByLabelText('source_type'))
    await user.click(screen.getByText('Tag'))
    fireEvent.focus(window)
    await waitFor(() => {
      expect(onRepositoryRequest).toHaveBeenCalledTimes(2)
    })
    await act(() => delay(50))

    expect(screen.getAllByText('Tag')).not.toHaveLength(0)
    expect(screen.queryByText('staging')).not.toBeInTheDocument()
  })
})
