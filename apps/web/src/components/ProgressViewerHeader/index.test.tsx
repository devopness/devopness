import '@testing-library/jest-dom'

import { SdkModels } from '@devopness/sdk-js'
import { fireEvent, render } from '@testing-library/react'
import moment from 'moment'
import { buildModuleSubDescription } from '@components/ProgressViewerUtils/ProgressViewerHeader'

import type { ProgressViewerHeaderData } from '.'
import ProgressViewerHeader from '.'

const actionTypeHumanReadable = 'Add'
const moduleName = 'Server'

const progressViewerHeaderProps: ProgressViewerHeaderData = {
  actionTypeHumanReadable,
  registeredModuleName: 'Devopness',
  actionContext: 'environment',
  actionContextName: 'Production',
  status: SdkModels.ActionStatus.InProgress,
  statusHumanReadable: 'In progress',
  statusReasonHumanReadable:
    'In progress: Action is running, being processed by a worker.',
  showModuleSubDescription: true,
  moduleSubDescription: [
    {
      content: buildModuleSubDescription(moduleName, actionTypeHumanReadable),
    },
  ],
  registeredModuleNameLink: 'sssss',
  startedAt: moment().format('MMMM DD, YYYY, HH:mm:ss'),
  triggeredBy: 'triggeredBy',
  successCounter: 1,
  failedCounter: 1,
  isLoading: false,
  moduleName,
  moduleIcon: {
    iconName: 'server',
    bgColorIcon: '#F5F5F5',
  },
}

describe('ProgressViewerHeader', () => {
  it('should render the component', () => {
    const { getByTestId } = render(
      <ProgressViewerHeader {...progressViewerHeaderProps} />
    )

    const progressViewerHeaderContainer = getByTestId('progress-viewer-header')
    const crumbsProgressViewers = progressViewerHeaderContainer.childNodes

    expect(progressViewerHeaderContainer).toBeInTheDocument()
    expect(crumbsProgressViewers[2]).toHaveTextContent('Devopness')
    expect(crumbsProgressViewers[2]).toHaveTextContent('Server: Add')
    expect(crumbsProgressViewers[4]).toHaveTextContent('Production')
  })

  describe('when the status is InProgress', () => {
    it('should render the component with the correct status', () => {
      const { getAllByTestId } = render(
        <ProgressViewerHeader
          {...progressViewerHeaderProps}
          status={SdkModels.ActionStatus.InProgress}
          statusHumanReadable="In progress"
        />
      )

      const crumbsProgressViewersContainers = getAllByTestId(
        'crumb-progress-viewer'
      )

      expect(crumbsProgressViewersContainers[0]).toHaveStyle(
        'background-color: #b9daff'
      )
      expect(crumbsProgressViewersContainers[0]).toHaveTextContent(
        'In progress'
      )
    })
  })

  describe('when the status is Completed', () => {
    it('should render the component with the correct status', () => {
      const { getAllByTestId } = render(
        <ProgressViewerHeader
          {...progressViewerHeaderProps}
          status={SdkModels.ActionStatus.Completed}
          statusHumanReadable="Completed"
        />
      )

      const crumbsProgressViewersContainers = getAllByTestId(
        'crumb-progress-viewer'
      )

      expect(crumbsProgressViewersContainers[0]).toHaveStyle(
        'background-color: #B6F2CC'
      )
      expect(crumbsProgressViewersContainers[0]).toHaveTextContent('Completed')
    })
  })

  describe('when the status is Failed', () => {
    it('should render the component with the correct status', () => {
      const { getAllByTestId } = render(
        <ProgressViewerHeader
          {...progressViewerHeaderProps}
          status={SdkModels.ActionStatus.Failed}
          statusHumanReadable="Failed"
        />
      )

      const crumbsProgressViewersContainers = getAllByTestId(
        'crumb-progress-viewer'
      )

      expect(crumbsProgressViewersContainers[0]).toHaveStyle(
        'background-color: #FECDCE'
      )
      expect(crumbsProgressViewersContainers[0]).toHaveTextContent('Failed')
    })
  })

  describe('when the status is Queued', () => {
    it('should render the component with the correct status', () => {
      const { getAllByTestId } = render(
        <ProgressViewerHeader
          {...progressViewerHeaderProps}
          status={SdkModels.ActionStatus.Queued}
          statusHumanReadable="Queued"
        />
      )

      const crumbsProgressViewersContainers = getAllByTestId(
        'crumb-progress-viewer'
      )

      expect(crumbsProgressViewersContainers[0]).toHaveStyle(
        'background-color: #b9daff'
      )
      expect(crumbsProgressViewersContainers[0]).toHaveTextContent('Queued')
    })
  })

  describe('when the status is Pending', () => {
    it('should render the component with the correct status', () => {
      const { getAllByTestId } = render(
        <ProgressViewerHeader
          {...progressViewerHeaderProps}
          status={SdkModels.ActionStatus.Pending}
          statusHumanReadable="Pending"
        />
      )

      const crumbsProgressViewersContainers = getAllByTestId(
        'crumb-progress-viewer'
      )

      expect(crumbsProgressViewersContainers[0]).toHaveStyle(
        'background-color: #feebc6'
      )
      expect(crumbsProgressViewersContainers[0]).toHaveTextContent('Pending')
    })
  })

  describe('when the action fails', () => {
    it('should render the "Retry" button', () => {
      const { getByText } = render(
        <ProgressViewerHeader
          {...progressViewerHeaderProps}
          status={SdkModels.ActionStatus.Failed}
        />
      )

      expect(getByText('Retry')).toBeInTheDocument()
    })

    it('should call the retryAction function when the button is clicked', () => {
      const retryAction = jest.fn()
      const { getByText } = render(
        <ProgressViewerHeader
          {...progressViewerHeaderProps}
          status={SdkModels.ActionStatus.Failed}
          retryAction={retryAction}
        />
      )

      fireEvent.click(getByText('Retry'))
      expect(retryAction).toHaveBeenCalledTimes(1)
    })

    it('should render the "Retry of" information when provided', () => {
      const retryOf = 12345
      const { getByText } = render(
        <ProgressViewerHeader
          {...progressViewerHeaderProps}
          status={SdkModels.ActionStatus.Failed}
          retryOf={retryOf}
        />
      )

      expect(getByText('Retry of:')).toBeInTheDocument()
      expect(getByText(`${retryOf}`)).toBeInTheDocument()
    })
  })
})
