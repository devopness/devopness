import { faker } from '@faker-js/faker'
import { renderHook } from '@testing-library/react-hooks'
import { rest } from 'msw'
import path from 'path'
import { networkRuleOptionsStaticMock } from 'tests-utils/msw/static/network-rule-options/responseMock'
import { BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS } from 'tests-utils/msw/static/network-rule-options/utils'
import server from 'tests-utils/server'

import { useStaticNetworkRules } from '.'
import { BASE_URL } from 'src/services/devopness/api'

describe('useStaticNetworkRules', () => {
  it('should return data correctly', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result, waitForNextUpdate } = renderHook(() =>
      useStaticNetworkRules(true, someKeyToForceReFetch)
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
        path.join(BASE_URL, BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS),
        (_, res, ctx) => res(ctx.status(500), ctx.text('Internal Server Error'))
      )
    )
    const someKeyToForceReFetch = faker.word.words()

    const { result, waitForNextUpdate } = renderHook(() =>
      useStaticNetworkRules(true, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitForNextUpdate()

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeTruthy()
  })

  it('should return dataOptions correctly', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result, waitForNextUpdate } = renderHook(() =>
      useStaticNetworkRules(true, someKeyToForceReFetch)
    )

    const expected: typeof result.current.dataOptions = {
      directions: networkRuleOptionsStaticMock.directions.map((direction) => ({
        label: direction.human_readable,
        value: direction.value,
      })),
      protocols: networkRuleOptionsStaticMock.protocols.map((protocol) => ({
        label: protocol.human_readable,
        value: {
          protocol: protocol.value,
          defaults: {
            port: protocol.defaults.port,
          },
        },
      })),
    }

    expect(result.current.dataOptions).toStrictEqual({
      directions: [],
      protocols: [],
    })
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitForNextUpdate()

    expect(result.current.dataOptions).toStrictEqual(expected)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()
  })
})
