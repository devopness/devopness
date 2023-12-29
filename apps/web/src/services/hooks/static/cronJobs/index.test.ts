import { faker } from '@faker-js/faker'
import { renderHook } from '@testing-library/react-hooks'
import { rest } from 'msw'
import path from 'path'
import { cronJobOptionsStaticMock } from 'tests-utils/msw/static/cronjob-options/responseMock'
import { BASE_ENDPOINT_GET_CRONJOB_OPTIONS } from 'tests-utils/msw/static/cronjob-options/utils'
import server from 'tests-utils/server'
import { requestSpy } from 'tests/setupTests'

import { useStaticCronJobs } from '.'
import { BASE_URL } from 'src/services/devopness/api'

describe('useStaticCronJobs', () => {
  it('should return data correctly', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result, waitForNextUpdate } = renderHook(() =>
      useStaticCronJobs(true, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitForNextUpdate()

    expect(result.current.data).toStrictEqual(cronJobOptionsStaticMock)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()
  })

  it('should return error correctly', async () => {
    server.resetHandlers(
      rest.get(
        path.join(BASE_URL, BASE_ENDPOINT_GET_CRONJOB_OPTIONS),
        (_, res, ctx) => res(ctx.status(500), ctx.text('Internal Server Error'))
      )
    )
    const someKeyToForceReFetch = faker.word.words()

    const { result, waitForNextUpdate } = renderHook(() =>
      useStaticCronJobs(true, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitForNextUpdate()

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeTruthy()
  })

  it('should not fetch data if shouldFetch is false', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result } = renderHook(() =>
      useStaticCronJobs(false, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()

    expect(requestSpy).not.toHaveBeenCalled()
  })
})
