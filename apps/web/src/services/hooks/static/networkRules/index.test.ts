import path from 'path'
import { faker } from '@faker-js/faker'
import { renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'
import { networkRuleOptionsStaticMock } from 'tests-utils/msw/static/network-rule-options/responseMock'
import { BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS } from 'tests-utils/msw/static/network-rule-options/utils'
import server from 'tests-utils/server'

import { useStaticNetworkRules } from '.'

describe('useStaticNetworkRules', () => {
  it('should return data correctly', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result } = renderHook(() =>
      useStaticNetworkRules(true, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitFor(() => {
      expect(result.current.isLoading).toBeFalsy()
    })

    expect(result.current.data).toStrictEqual(networkRuleOptionsStaticMock)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()
  })

  it('should return error correctly', async () => {
    server.resetHandlers(
      http.get(
        path.join(BASE_URL, BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS),
        () =>
          new HttpResponse('Internal Server Error', {
            status: 500,
          })
      )
    )
    const someKeyToForceReFetch = faker.word.words()

    const { result } = renderHook(() =>
      useStaticNetworkRules(true, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitFor(() => {
      expect(result.current.isLoading).toBeFalsy()
    })

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeTruthy()
  })
})
