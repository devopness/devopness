import { renderHook } from '@testing-library/react-hooks'
import { rest } from 'msw'
import { networkRuleOptionsStaticMock } from 'tests-utils/msw/static/network-rule-options/responseMock'
import server from 'tests-utils/server'

import { useStaticNetworkRules } from '.'

describe('useStaticNetworkRules', () => {
  it('should return data correctly', async () => {
    const { result, waitForNextUpdate } = renderHook(() =>
      useStaticNetworkRules()
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitForNextUpdate()

    expect(result.current.data).toStrictEqual(networkRuleOptionsStaticMock)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()
  })

  it('should return error correctly', async () => {
    server.resetHandlers(
      rest.get(
        `${process.env.DEVOPNESS_URL_API}/static/network-rule-options`,
        (_, res, ctx) => res(ctx.status(500), ctx.text('Internal Server Error'))
      )
    )

    const { result, waitForNextUpdate } = renderHook(() =>
      useStaticNetworkRules(true, 'some-super-random-key-to-force-fetch')
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitForNextUpdate()

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeTruthy()
  })
})
