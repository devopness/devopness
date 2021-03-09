import React, { Suspense } from 'react'
import PropTypes from 'prop-types'
import { Router as ReachRouter, Redirect } from '@reach/router'

import { useAuth } from '../../../redux/auth'

import Loader from 'app/components/core/Loader'

// INFO Route Wrappers
import BaseWrapper from './wrappers/Base'
import ProjectsWrapper from './wrappers/ProjectsWrapper'
import OpenedProjectWrapper from './wrappers/OpenedProjectWrapper'
import ApplicationWrapper from './wrappers/ApplicationWrapper'
import DeploymentsWrapper from '../../../router/wrappers/DeploymentsWrapper'
import OpenedDeploymentWrapper from '../../../router/wrappers/OpenedDeploymentWrapper'
import OpenedEnvironmentWrapper from '../../../router/wrappers/OpenedEnvironmentWrapper'
import EnvironmentNetworkRulesWrapper from '../../../router/wrappers/EnvironmentNetworkRulesWrapper'
import OpenedNetworkRuleWrapper from '../../../router/wrappers/OpenedNetworkRuleWrapper'
import EnvironmentServersWrapper from '../../../router/wrappers/EnvironmentServersWrapper'
import OpenedServerWrapper from '../../../router/wrappers/OpenedServerWrapper'
import EnvironmentDaemonsWrapper from '../../../router/wrappers/EnvironmentDaemonsWrapper'
import OpenedDaemonWrapper from '../../../router/wrappers/OpenedDaemonWrapper'
import OpenedSSHKeyWrapper from '../../../router/wrappers/OpenedSSHKeyWrapper'
import EnvironmentSSHKeysWrapper from '../../../router/wrappers/EnvironmentSSHKeysWrapper'
import EnvironmentServicesWrapper from '../../../router/wrappers/EnvironmentServicesWrapper'
import OpenedServiceWrapper from '../../../router/wrappers/OpenedServiceWrapper'
import EnvironmentCronJobsWrapper from '../../../router/wrappers/EnvironmentCronJobsWrapper'
import OpenedCronJobWrapper from '../../../router/wrappers/OpenedCronJobWrapper'

// INFO Routes
import NotFound from '../../../pages/404'

import Login from '../../../pages/Account/Login'
import SignUp from '../../../pages/Account/SignUp'
import ForgotPassword from '../../../pages/Account/ForgotPassword'
import ResetPassword from '../../../pages/Account/ResetPassword'
import ConfirmSubscription from '../../../pages/Account/ConfirmSubscription'

import Servers from '../../../pages/Servers'
import Environments from '../../../pages/Environments'
import Projects from '../../../pages/Projects'
import CronJobs from '../../../pages/CronJobs'
import SSHKeys from '../../../pages/SSHKeys'
import Daemons from '../../../pages/Daemons'
import NetworkRules from '../../../pages/NetworkRules'
import SourceProviders from '../../../pages/Profile/SourceProviders'
import Applications from '../../../pages/Applications'
import Deployments from '../../../pages/Applications/Deployments'
import Deploy from '../../../pages/Applications/Deploy'
import Variables from '../../../pages/Applications/Variables'
import SSL from '../../../pages/Applications/SSL'
import Pipeline from '../../../pages/Applications/Pipeline'
import Services from '../../../pages/Services'
import ProgressViewerUtils from '../../../utils/ProgressViewerUtils'

// INFO Template

import PrivatePage2 from '../../../router/PrivatePage'
import CloudProviders from 'src/pages/Profile/CloudProviders'

const RouteWrapperProps = {
  as: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
}

function PublicRouteWrapper({ as: Component, ...props }) {
  const { isLogged } = useAuth()

  if (isLogged) {
    return <Redirect noThrow to='/projects' />
  }

  return <Component {...props} />
}

PublicRouteWrapper.propTypes = RouteWrapperProps

function PrivateRouteWrapper({ as: Component, ...props }) {
  const { isLogged } = useAuth()

  if (!isLogged) {
    return <Redirect noThrow to='/login' />
  }

  return (
    isLogged && (
      <PrivatePage2>
        <Component {...props} />
      </PrivatePage2>
    )
  )
}

PrivateRouteWrapper.propTypes = RouteWrapperProps

const Router = () => {
  return (
    <Suspense fallback={<Loader />}>
      <ReachRouter>
        <PublicRouteWrapper as={Login} path='login' />
        <PublicRouteWrapper as={SignUp} path='signup' />

        <PublicRouteWrapper as={ForgotPassword} path='/forgot-password' />
        <PublicRouteWrapper
          as={ConfirmSubscription}
          path='/profile/confirm-subscription'
        />
        <PublicRouteWrapper as={ResetPassword} path='/profile/reset-password' />

        <PrivateRouteWrapper as={BaseWrapper} path='profile'>
          <BaseWrapper path='source-providers'>
            <NotFound default subject='source provider' />
            <SourceProviders.Summary path='/' />
            <SourceProviders.Details path=':sourceProviderId' />
          </BaseWrapper>

          <BaseWrapper path='cloud-providers'>
            <CloudProviders.New path='add' />
          </BaseWrapper>
        </PrivateRouteWrapper>
        <PrivateRouteWrapper as={BaseWrapper} path='actions/'>
          <NotFound default subject='action' />
          <ProgressViewerUtils path=':actionId' />
        </PrivateRouteWrapper>

        {/* [!] The projects/add is outside the /projects route wrapper because
        ReachRouter can't distinguish '/add' from '/:projectId' then we end up at the edit route and
        being redirected back to /projects */}
        <PrivateRouteWrapper as={ProjectsWrapper} path='projects/add'>
          <Projects.New path='/' />
        </PrivateRouteWrapper>

        <PrivateRouteWrapper as={ProjectsWrapper} path='projects'>
          <Projects.Summary path='/' />

          <OpenedProjectWrapper path=':projectId'>
            <NotFound default subject='project' />
            <Projects.Edit path='edit' />

            <BaseWrapper path='environments'>
              <NotFound default subject='environment' />

              <Environments.Summary path='/' />
              <Environments.New path='add' />

              <OpenedEnvironmentWrapper path=':environmentId'>
                <Environments.Modules path='/' />
                <Environments.Edit path='edit' />

                <BaseWrapper path='network'>
                  <NotFound default subject='network' />
                  <NetworkRules.New path='add' />
                  <OpenedNetworkRuleWrapper path=':networkId'>
                    <NetworkRules.Details path='/' />
                  </OpenedNetworkRuleWrapper>
                  <EnvironmentNetworkRulesWrapper path='/'>
                    <NetworkRules.Summary path='/' />
                  </EnvironmentNetworkRulesWrapper>
                </BaseWrapper>

                <BaseWrapper path='servers'>
                  <NotFound default subject='servers' />
                  <Servers.New path='add' />
                  <OpenedServerWrapper path=':serverId'>
                    <Servers.Details path='/' />
                    <Servers.Setup path='/setup/' />
                    <Servers.Edit path='/redefine-connection/' />
                  </OpenedServerWrapper>
                  <EnvironmentServersWrapper path='/'>
                    <Servers.Summary path='/' />
                  </EnvironmentServersWrapper>
                </BaseWrapper>

                <BaseWrapper path='daemons'>
                  <NotFound default subject='daemon' />
                  <Daemons.New path='add' />
                  <OpenedDaemonWrapper path=':daemonId'>
                    <Daemons.Details path='/' />
                    <Daemons.Edit path='edit' />
                  </OpenedDaemonWrapper>
                  <EnvironmentDaemonsWrapper path='/'>
                    <Daemons.Summary path='/' />
                  </EnvironmentDaemonsWrapper>
                </BaseWrapper>

                <BaseWrapper path='ssh-keys'>
                  <NotFound default subject='SSH key' />
                  <SSHKeys.New path='add' />

                  <OpenedSSHKeyWrapper path=':sshKeyId'>
                    <SSHKeys.Details path='/' />
                  </OpenedSSHKeyWrapper>
                  <EnvironmentSSHKeysWrapper path='/'>
                    <SSHKeys.Summary path='/' />
                  </EnvironmentSSHKeysWrapper>
                </BaseWrapper>

                <BaseWrapper path='services'>
                  <NotFound default subject='service' />
                  <Services.New path='add' />
                  <OpenedServiceWrapper path=':serviceId'>
                    <Services.Details path='/' />
                  </OpenedServiceWrapper>
                  <EnvironmentServicesWrapper path='/'>
                    <Services.Summary path='/' />
                  </EnvironmentServicesWrapper>
                </BaseWrapper>

                <BaseWrapper path='cronjobs'>
                  <NotFound default subject='cronjob' />
                  <CronJobs.New path='add' />
                  <OpenedCronJobWrapper path=':cronjobId'>
                    <CronJobs.Details path='/' />
                    <CronJobs.Edit path='edit' />
                  </OpenedCronJobWrapper>
                  <EnvironmentCronJobsWrapper path='/'>
                    <CronJobs.Summary path='/' />
                  </EnvironmentCronJobsWrapper>
                </BaseWrapper>
              </OpenedEnvironmentWrapper>
            </BaseWrapper>

            <BaseWrapper path='daemons'>
              <NotFound default subject='daemon' />

              <Daemons.Summary path='/' />
              <Daemons.New path='add' />

              <BaseWrapper path=':daemonId'>
                <Daemons.Details path='/' />
                <Daemons.Edit path='edit' />
              </BaseWrapper>
            </BaseWrapper>

            <BaseWrapper path='ssh-keys'>
              <NotFound default subject='SSH key' />

              <SSHKeys.Summary path='/' />
              <SSHKeys.New path='add' />

              <SSHKeys.Details path=':sshKeyId' />
            </BaseWrapper>

            <BaseWrapper path='applications'>
              <NotFound default subject='application' />

              <Applications.Summary path='/' />
              <Applications.New path='add' />

              <ApplicationWrapper path=':applicationId'>
                <Applications.Details path='/' />
                <Applications.Edit path='edit' />

                <Deploy.New path='deploy' />

                <DeploymentsWrapper path='deployments'>
                  <NotFound default subject='deployment' />

                  <Deployments.Summary path='/' />

                  <OpenedDeploymentWrapper path=':deployId'>
                    <Deployments.ProgressViewer path='/' />
                  </OpenedDeploymentWrapper>
                </DeploymentsWrapper>

                <BaseWrapper path='pipeline'>
                  <NotFound default subject='pipeline' />

                  <Pipeline.Summary path='/' />
                  <Pipeline.New path='add' />
                </BaseWrapper>

                <BaseWrapper path='variables'>
                  <NotFound default subject='variable' />

                  <Variables.Summary path='/' />
                  <Variables.New path='add' />
                  <Variables.Edit path='/:variableId/edit/' />
                </BaseWrapper>

                <SSL.New path='ssl' />
              </ApplicationWrapper>
            </BaseWrapper>
          </OpenedProjectWrapper>
        </PrivateRouteWrapper>

        {/* This is temporary redirect for a removed route, until we have removed all references to it */}
        <Redirect
          noThrow
          from='/projects/:projectId'
          to='/projects/:projectId/edit'
        />

        <Redirect noThrow from='*' to='/projects' />
      </ReachRouter>
    </Suspense>
  )
}

export default Router
