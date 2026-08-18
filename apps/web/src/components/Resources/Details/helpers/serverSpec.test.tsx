import type { UseResourceData } from 'src/hooks/useResource'
import { EMPTY_CONTENT } from 'src/constants/content'
import { serverResponseMock } from 'tests-utils/msw/servers/responseMocks'

import { resourceDataToDetails } from '.'

describe('resourceDataToDetails', () => {
  describe('server_spec', () => {
    it('should format the spec from instance_spec values', () => {
      const result = resourceDataToDetails.server_spec(
        serverResponseMock as unknown as NonNullable<UseResourceData>
      )

      expect(result).toEqual({
        emptyContent: EMPTY_CONTENT,
        label: 'spec',
        value: '2 vCPUs, 8 GB RAM',
      })
    })

    it('should hide the instance spec when instance_spec is null', () => {
      const mockWithoutSpec = {
        provision_input: {
          settings: {
            instance_spec: null,
          },
        },
      }

      const result = resourceDataToDetails.server_spec(
        mockWithoutSpec as unknown as NonNullable<UseResourceData>
      )

      expect(result).toEqual({
        emptyContent: EMPTY_CONTENT,
        label: 'spec',
        value: undefined,
      })
    })
  })
})
