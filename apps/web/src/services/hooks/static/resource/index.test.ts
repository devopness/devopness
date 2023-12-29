import { useStaticResource } from '@hooks/static'
import { renderHook } from '@testing-library/react-hooks'
import { applicationOptionsStaticMock } from 'tests-utils/msw/static/application-options/responseMock'
import { serverOptionsStaticMock } from 'tests-utils/msw/static/server-options/responseMock'
import { serviceOptionsStaticMock } from 'tests-utils/msw/static/service-options/responseMock'

import type { ResourceTypeStatic } from '.'

describe('useStaticResource', () => {
  type ResourceTypesTestVariations = {
    resourceType: ResourceTypeStatic
    expected: unknown
  }

  const resourceTypesTestVariations: ResourceTypesTestVariations[] = [
    {
      resourceType: 'application',
      expected: applicationOptionsStaticMock,
    },
    {
      resourceType: 'server',
      expected: serverOptionsStaticMock,
    },
    {
      resourceType: 'service',
      expected: serviceOptionsStaticMock,
    },
  ]
  it.each(resourceTypesTestVariations)(
    'should return the correct hook when resourceType is "$resourceType"',
    async ({ expected, resourceType }) => {
      const { result, waitForNextUpdate } = renderHook(() =>
        useStaticResource(resourceType)
      )

      await waitForNextUpdate()

      // Based on the hook return is possible to know if the correct hook was called
      // example: if the resourceType is "application" the hook called was "useStaticApplication" and should return the "data" correspondent to this hook,
      // in this case the "applicationOptionsStaticMock"
      expect(result.current.data).toStrictEqual(expected)
    }
  )
})
