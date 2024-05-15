import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { rest } from 'msw'
import {
  renderWithRouter,
  waitFor,
  mockHistory,
} from 'tests-utils/custom-render'
import {
  serverResponseAWSMock,
  serverResponseDigitaloceanMock,
  serverResponseGcpMock,
} from 'tests-utils/msw/servers/responseMocks'
import {
  cloudProviderServiceOptionsAWSResponseMock,
  cloudProviderServiceCodeDigitalOceanResponseMock,
  cloudProviderServiceCodeGCPResponseMock,
} from 'tests-utils/msw/static/cloud-provider-service-options/responseMock'
import server from 'tests-utils/server'

import { RemoveResource as RemoveForm } from '.'
import { requestSpy } from '../../../../tests/setupTests'
import {
  resourceNameErrorMsg,
  resourceNameInputKey,
} from './Steps/Confirmation'

// This test is deactivated because is a flaky test, sometimes the test fails with timeout error
// references that should help to fix this test:
// 1. https://github.com/kulshekhar/ts-jest/issues/259
// 2. https://github.com/testing-library/dom-testing-library/issues/820
// 3. https://viralganatra.com/speed-up-tests-jest-react-testing-library-circleci/
// 4. https://dev.to/merri/making-those-react-tests-faster-and-nicer-35f4
describe.skip('<Forms.Remove />', () => {
  const serversResponseMocks = [
    {
      serverResponseMock: serverResponseAWSMock,
      cloudProviderServiceOptionsResponseMock:
        cloudProviderServiceOptionsAWSResponseMock,
    },
    {
      serverResponseMock: serverResponseDigitaloceanMock,
      cloudProviderServiceOptionsResponseMock:
        cloudProviderServiceCodeDigitalOceanResponseMock,
    },
    {
      serverResponseMock: serverResponseGcpMock,
      cloudProviderServiceOptionsResponseMock:
        cloudProviderServiceCodeGCPResponseMock,
    },
  ]
  describe.each(serversResponseMocks)(
    'When resource type is a $serverResponseMock.provider_name_human_readable Server',
    ({ serverResponseMock, cloudProviderServiceOptionsResponseMock }) => {
      const pathParams: Parameters<typeof RemoveForm>[0] = {
        projectId: String(1),
        // @ts-ignore Is not allowed to use 'environments' as 'collection' value, but is necessary to test this component
        collection: 'environments',
        collectionId: 1,
        resourceType: 'servers',
        resourceId: serverResponseMock.id,
        path: '/projects/:projectId/environments/:collectionId/servers/:resourceId/remove',
        default: false,
        location: mockHistory.location,
        navigate: mockHistory.navigate,
      }

      const uri = `/projects/${pathParams.projectId}/environments/${pathParams.collectionId}/servers/${pathParams.resourceId}/remove`
      const serverCloudProviderServicesStaticData =
        cloudProviderServiceOptionsResponseMock?.resource_types?.find(
          (resourceTypeData) =>
            resourceTypeData?.devopness_resource_type ===
            SdkModels.ResourceType.Server
        )

      it('should renders correctly with 2 steps (Options and Confirmation)', async () => {
        const { queryByText } = renderWithRouter(
          <RemoveForm
            {...pathParams}
            uri={uri}
          />
        )

        // Waiting for loading
        await waitFor(() => {
          expect(queryByText('Options')).toBeInTheDocument()
          expect(queryByText('Confirmation')).toBeInTheDocument()
        })
      })

      it('should be able to navigate to next step', async () => {
        const { getByLabelText, getByTestId, user } = renderWithRouter(
          <RemoveForm
            {...pathParams}
            uri={uri}
          />
        )

        // Waiting for loading
        await waitFor(() => {
          expect(getByTestId('step1').attributes).not.toHaveProperty('disabled')
          expect(getByTestId('step2').attributes).toHaveProperty('disabled')
        })

        await user.click(getByLabelText('Next', { selector: 'button' }))

        expect(getByTestId('step1').attributes).toHaveProperty('disabled')
        expect(getByTestId('step2').attributes).not.toHaveProperty('disabled')
      })

      it('should be able to navigate to previous step', async () => {
        const { getByLabelText, getByTestId, user } = renderWithRouter(
          <RemoveForm
            {...pathParams}
            uri={uri}
          />
        )
        // Waiting for loading
        await waitFor(() => {
          expect(getByTestId('step1').attributes).not.toHaveProperty('disabled')
          expect(getByTestId('step2').attributes).toHaveProperty('disabled')
        })

        await user.click(getByLabelText('Next', { selector: 'button' }))

        expect(getByTestId('step1').attributes).toHaveProperty('disabled')
        expect(getByTestId('step2').attributes).not.toHaveProperty('disabled')

        await user.click(getByLabelText('Previous', { selector: 'button' }))

        expect(getByTestId('step1').attributes).not.toHaveProperty('disabled')
        expect(getByTestId('step2').attributes).toHaveProperty('disabled')
      })

      describe.if(
        Boolean(
          serverCloudProviderServicesStaticData?.can_keep_disk_after_delete_server
        )
      )('Options step (Step 1)', () => {
        it('should be possible to select some radio', async () => {
          const { findAllByRole, user } = renderWithRouter(
            <RemoveForm
              {...pathParams}
              uri={uri}
            />
          )

          let radios: HTMLElement[] = []
          radios = await findAllByRole('radio')

          expect(radios[0]).toBeChecked()
          expect(radios[1]).not.toBeChecked()

          await user.click(radios[1])

          expect(radios[0]).not.toBeChecked()
          expect(radios[1]).toBeChecked()

          await user.click(radios[0])

          expect(radios[0]).toBeChecked()
          expect(radios[1]).not.toBeChecked()
        })

        it('when select "No", should render warning info', async () => {
          const { getByText, findAllByRole, user } = renderWithRouter(
            <RemoveForm
              {...pathParams}
              uri={uri}
            />
          )

          let radios: HTMLElement[] = []
          radios = await findAllByRole('radio')

          await user.click(radios[0])

          expect(getByText('WARNING:')).toBeInTheDocument()
        })

        it('when select "Yes", should render danger info', async () => {
          const { getByText, findAllByRole, user } = renderWithRouter(
            <RemoveForm
              {...pathParams}
              uri={uri}
            />
          )

          let radios: HTMLElement[] = []
          radios = await findAllByRole('radio')

          await user.click(radios[1])

          // As stepper component render all steps in dom and Confirmation step has a 'DANGER:' too, is needed get by text and not suffix 'DANGER:'
          expect(
            getByText('All persistent disks will be permanently destroyed.')
          ).toBeInTheDocument()
        })
      })

      describe.if(
        !Boolean(
          serverCloudProviderServicesStaticData?.can_keep_disk_after_delete_server
        )
      )('Options step (Step 1)', () => {
        it('radio buttons should be disabled with "Yes" selected', async () => {
          const { findAllByRole } = renderWithRouter(
            <RemoveForm
              {...pathParams}
              uri={uri}
            />
          )

          let radios: HTMLElement[] = []
          radios = await findAllByRole('radio')

          expect(radios[0]).toBeDisabled()
          expect(radios[0]).not.toBeChecked()
          expect(radios[1]).toBeDisabled()
          expect(radios[1]).toBeChecked()
        })
      })

      describe('Confirmation step (Step 2)', () => {
        const renderInStep2 = async (keepDisk = true) => {
          const renderMethods = renderWithRouter(
            <RemoveForm
              {...pathParams}
              uri={uri}
            />
          )

          if (
            !keepDisk &&
            serverCloudProviderServicesStaticData?.can_keep_disk_after_delete_server
          ) {
            let radios: HTMLElement[] = []

            radios = await renderMethods.findAllByRole('radio')

            await renderMethods.user.click(radios[1])
          }

          await renderMethods.user.click(
            await renderMethods.findByLabelText('Next', { selector: 'button' })
          )

          return renderMethods
        }

        it('should render Step 2 correctly', async () => {
          const { getByText } = await renderInStep2()

          expect(
            getByText(`Delete Server: ${serverResponseMock.name}`)
          ).toBeInTheDocument()
        })

        it('should validate empty required input fields', async () => {
          const { getByText, queryByText, getByLabelText, user } =
            await renderInStep2()

          expect(queryByText('This field is required!')).toBeNull()

          await user.click(
            getByLabelText('Delete Server', { selector: 'button' })
          )

          expect(getByText('This field is required!')).toBeInTheDocument()
        })

        it('should validate matching input value correctly', async () => {
          const { queryByText, getByLabelText, getByTestId, user } =
            await renderInStep2()

          const button = getByLabelText('Delete Server', { selector: 'button' })

          expect(queryByText(resourceNameErrorMsg)).toBeNull()
          expect(button).not.toBeDisabled()

          await user.type(getByTestId(resourceNameInputKey), 'wrong value')
          await user.click(button)

          expect(queryByText(resourceNameErrorMsg)).toBeInTheDocument()
          expect(button).toBeDisabled()
        })

        it('should clear errors when input value is valid', async () => {
          const { queryByText, getByLabelText, getByTestId, getByRole, user } =
            await renderInStep2()

          const button = getByLabelText('Delete Server', { selector: 'button' })
          const checkbox = getByRole('checkbox')

          await user.type(getByTestId(resourceNameInputKey), 'wrong value')
          await user.click(button)

          await user.clear(getByTestId(resourceNameInputKey))
          await user.type(
            getByTestId(resourceNameInputKey),
            serverResponseMock.name
          )
          await user.click(checkbox)

          expect(queryByText(resourceNameErrorMsg)).toBeNull()
          expect(button).not.toBeDisabled()
        })

        it("when clicked 'Enter' in input and don't pass in form validation should show error", async () => {
          const { getByLabelText, getByTestId, queryByText, user } =
            await renderInStep2()

          const button = getByLabelText('Delete Server', { selector: 'button' })

          await user.type(
            getByTestId(resourceNameInputKey),
            'wrong value{enter}'
          )

          expect(queryByText(resourceNameErrorMsg)).toBeInTheDocument()
          expect(button).toBeDisabled()
        })

        const baseUrl = `${process.env.DEVOPNESS_URL_API}/servers/${pathParams.resourceId}?destroy_server_disks=`
        const deleteServerVariations = [
          {
            description:
              'should delete server when all validations pass without delete disk',
            keepDisk: true,
          },
          {
            description:
              'should delete server when all validations pass with delete disk',
            keepDisk: false,
          },
        ]
        it.each(deleteServerVariations)(
          '$description',
          async ({ keepDisk }) => {
            const { getByLabelText, getByTestId, getByRole, history, user } =
              await renderInStep2(keepDisk)

            await user.type(
              getByTestId(resourceNameInputKey),
              serverResponseMock.name
            )
            await user.click(getByRole('checkbox'))
            await user.click(
              getByLabelText('Delete Server', { selector: 'button' })
            )

            expect(requestSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                method: 'DELETE',
                url: new URL(baseUrl + !keepDisk),
              })
            )
            // When delete server and has success should be redirect to Action Viewera
            expect(history.location.pathname).toBe('/actions/1')
          }
        )

        it.each(deleteServerVariations)(
          '$description (using Enter key to submit form)',
          async ({ keepDisk }) => {
            const { getByTestId, getByRole, history, user } =
              await renderInStep2(keepDisk)

            await user.click(getByRole('checkbox'))
            await user.type(
              getByTestId(resourceNameInputKey),
              `${serverResponseMock.name}{enter}`
            )

            expect(requestSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                method: 'DELETE',
                url: new URL(baseUrl + !keepDisk),
              })
            )
            // When delete server and has success should be redirect to Action Viewer
            expect(history.location.pathname).toBe('/actions/1')
          }
        )

        it.each(deleteServerVariations)(
          'should show FormError when delete server API return error',
          async ({ keepDisk }) => {
            const {
              getByLabelText,
              getByTestId,
              getByRole,
              user,
              history,
              getByText,
            } = await renderInStep2(keepDisk)

            server.resetHandlers(
              rest.delete(
                `${process.env.DEVOPNESS_URL_API}/servers/:serverId`,
                (_, res, ctx) =>
                  res(
                    ctx.status(500),
                    ctx.json({ message: 'Internal Server Error' })
                  )
              )
            )

            await user.type(
              getByTestId(resourceNameInputKey),
              serverResponseMock.name
            )
            await user.click(getByRole('checkbox'))
            await user.click(
              getByLabelText('Delete Server', { selector: 'button' })
            )

            expect(requestSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                method: 'DELETE',
                url: new URL(baseUrl + !keepDisk),
              })
            )
            // When delete server and has error should not be redirect to Action Viewer
            expect(history.location.pathname).toBe('/')
            expect(getByText('Internal Server Error')).toBeInTheDocument()
          }
        )
      })
    }
  )
})
