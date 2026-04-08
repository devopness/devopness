import useSWR from 'swr'

import { useRepositoryByApplication } from '.'

// TODO: remove mock to use MSW
// reference: https://github.com/devopness/devopness-web-app/blob/main/tests/README.md#msw
// code exemple: https://github.com/devopness/devopness-web-app/blob/main/src/services/hooks/staticNetworkRules/index.test.ts
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useStaticNetworkRules', () => {
  it('should return data correctly', async () => {
    const responseDataMock = {
      html_url: 'https://source-provider.com/repository_owner/repository_name',
      full_name: 'repository_owner/repository_name',
      user_name: 'repository_owner',
      name: 'repository_name',
      tags: [],
      branches: [],
    } satisfies ReturnType<typeof useRepositoryByApplication>['data']

    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: responseDataMock,
      },
    })

    const result = useRepositoryByApplication(1, null)

    expect(result.data).toStrictEqual(responseDataMock)
    expect(result.isLoading).toBeFalsy()
  })
})
