import React from 'react'

import '@testing-library/jest-dom'

import { SdkModels } from '@devopness/sdk-js'
import { render } from '@testing-library/react'
import moment from 'moment'
import { buildModuleSubDescription } from 'src/utils/ProgressViewerUtils/ProgressViewerHeader'

import type { ProgressViewerHeaderData } from '.'
import ProgressViewerHeader from '.'

const actionTypeHumanReadable = 'Add'
const moduleName = 'Server'

const progressViewerHeaderProps: ProgressViewerHeaderData = {
  actionTypeHumanReadable,
  registeredModuleName: 'Devopness',
  environmentName: 'Production',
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
})
