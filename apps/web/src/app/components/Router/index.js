import React, { Suspense } from 'react'
import PropTypes from 'prop-types'
import { Router as ReachRouter, Redirect } from '@reach/router'

import { useAuth } from 'src/redux/auth'
import Loader from 'app/components/core/Loader'

// INFO Route Wrappers
import BaseWrapper from './wrappers/Base'
import ProjectsWrapper from './wrappers/ProjectsWrapper'
import OpenedProjectWrapper from './wrappers/OpenedProjectWrapper'
import ApplicationDeploymentsWrapper from 'src/router/wrappers/ApplicationDeploymentsWrapper'
import ApplicationPipelinesWrapper from 'src/router/wrappers/ApplicationPipelinesWrapper'
import OpenedEnvironmentWrapper from 'src/router/wrappers/OpenedEnvironmentWrapper'
import EnvironmentNetworkRulesWrapper from 'src/router/wrappers/EnvironmentNetworkRulesWrapper'
import OpenedNetworkRuleWrapper from 'src/router/wrappers/OpenedNetworkRuleWrapper'
import EnvironmentServersWrapper from 'src/router/wrappers/EnvironmentServersWrapper'
import OpenedServerWrapper from 'src/router/wrappers/OpenedServerWrapper'
import EnvironmentDaemonsWrapper from 'src/router/wrappers/EnvironmentDaemonsWrapper'
import OpenedDaemonWrapper from 'src/router/wrappers/OpenedDaemonWrapper'
import OpenedSSHKeyWrapper from 'src/router/wrappers/OpenedSSHKeyWrapper'
import EnvironmentSSHKeysWrapper from 'src/router/wrappers/EnvironmentSSHKeysWrapper'
import EnvironmentServicesWrapper from 'src/router/wrappers/EnvironmentServicesWrapper'
import OpenedServiceWrapper from 'src/router/wrappers/OpenedServiceWrapper'
import EnvironmentCronJobsWrapper from 'src/router/wrappers/EnvironmentCronJobsWrapper'
import OpenedCronJobWrapper from 'src/router/wrappers/OpenedCronJobWrapper'
import EnvironmentApplicationsWrapper from 'src/router/wrappers/EnvironmentApplicationsWrapper'
import OpenedApplicationWrapper from 'src/router/wrappers/OpenedApplicationWrapper'
import ApplicationVariablesWrapper from 'src/router/wrappers/ApplicationVariablesWrapper'
import VariableWrapper from 'src/router/wrappers/VariableWrapper'

// INFO Route pages
import NotFound from 'src/pages/404'
import Login from 'src/pages/Account/Login'
import SignUp from 'src/pages/Account/SignUp'
import ForgotPassword from 'src/pages/Account/ForgotPassword'
import ResetPassword from 'src/pages/Account/ResetPassword'
import ConfirmSubscription from 'src/pages/Account/ConfirmSubscription'
import Servers from 'src/pages/Servers'
import Environments from 'src/pages/Environments'
import Projects from 'src/pages/Projects'
import CronJobs from 'src/pages/CronJobs'
import SSHKeys from 'src/pages/SSHKeys'
import Daemons from 'src/pages/Daemons'
import NetworkRules from 'src/pages/NetworkRules'
import SourceProviders from 'src/pages/Profile/SourceProviders'
import Applications from 'src/pages/Applications'
import Deployments from 'src/pages/Applications/Deployments'
import Deploy from 'src/pages/Applications/Deploy'
import Variables from 'src/pages/Applications/Variables'
import SSL from 'src/pages/Applications/SSL'
import Pipeline from 'src/pages/Applications/Pipeline'
import Services from 'src/pages/Services'
import CloudProviders from 'src/pages/Profile/CloudProviders'

import ProgressViewerUtils from 'src/utils/ProgressViewerUtils'

// INFO Template
import PrivatePage from 'src/router/templates/PrivatePage'

const RouteWrapperProps = {
  as: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
}

function PublicRouteWrapper({ as: Component, ...props }) {
  const { isLogged } = useAuth()

  if (isLogged) {
    return <Redirect noThrow to="/projects" />
  }

  return <Component {...props} />
}

PublicRouteWrapper.propTypes = RouteWrapperProps

function PrivateRouteWrapper({ as: Component, ...props }) {
  const { isLogged } = useAuth()

  if (!isLogged) {
    return <Redirect noThrow to="/login" />
  }

  return (
    isLogged && (
      <PrivatePage>
        <Component {...props} />
      </PrivatePage>
    )
  )
}

PrivateRouteWrapper.propTypes = RouteWrapperProps

// INFO Routes
const Router = () => {
  return (
    <Suspense fallback={<Loader />}>
      <ReachRouter>
        <PublicRouteWrapper as={Login} path="login" />
        <PublicRouteWrapper as={SignUp} path="signup" />

        <PublicRouteWrapper as={ForgotPassword} path="/forgot-password" />
        <PublicRouteWrapper
          as={ConfirmSubscription}
          path="/profile/confirm-subscription"
        />
        <PublicRouteWrapper as={ResetPassword} path="/profile/reset-password" />

        <PrivateRouteWrapper as={BaseWrapper} path="profile">
          <BaseWrapper path="source-providers">
            <NotFound default subject="source provider" />
            <SourceProviders.Summary path="/" />
            <SourceProviders.New path="/add" />
            <SourceProviders.Details path=":sourceProviderId" />
          </BaseWrapper>

          <BaseWrapper path="cloud-providers">
            <CloudProviders.Summary path="/" />
            <CloudProviders.New path="add" />
          </BaseWrapper>
        </PrivateRouteWrapper>
        <PrivateRouteWrapper as={BaseWrapper} path="actions/">
          <NotFound default subject="action" />
          <ProgressViewerUtils path=":actionId" />
        </PrivateRouteWrapper>

        {/* [!] The projects/add is outside the /projects route wrapper because
        ReachRouter can't distinguish '/add' from '/:projectId' then we end up at the edit route and
        being redirected back to /projects */}
        <PrivateRouteWrapper as={ProjectsWrapper} path="projects/add">
          <Projects.New path="/" />
        </PrivateRouteWrapper>

        <PrivateRouteWrapper as={ProjectsWrapper} path="projects">
          <Projects.Summary path="/" />

          <OpenedProjectWrapper path=":projectId">
            <NotFound default subject="project" />
            <Projects.Edit path="edit" />

            <BaseWrapper path="environments">
              <NotFound default subject="environment" />

              <Environments.Summary path="/" />
              <Environments.New path="add" />

              <OpenedEnvironmentWrapper path=":environmentId">
                <Environments.Modules path="/" />
                <Environments.Edit path="edit" />

                <BaseWrapper path="network">
                  <NotFound default subject="network" />
                  <NetworkRules.New path="add" />
                  <OpenedNetworkRuleWrapper path=":networkId">
                    <NetworkRules.Details path="/" />
                  </OpenedNetworkRuleWrapper>
                  <EnvironmentNetworkRulesWrapper path="/">
                    <NetworkRules.Summary path="/" />
                  </EnvironmentNetworkRulesWrapper>
                </BaseWrapper>

                <BaseWrapper path="servers">
                  <NotFound default subject="servers" />
                  <Servers.New path="add" />
                  <OpenedServerWrapper path=":serverId">
                    <Servers.Details path="/" />
                    <Servers.Setup path="/setup/" />
                    <Servers.Edit path="/redefine-connection/" />
                  </OpenedServerWrapper>
                  <EnvironmentServersWrapper path="/">
                    <Servers.Summary path="/" />
                  </EnvironmentServersWrapper>
                </BaseWrapper>

                <BaseWrapper path="daemons">
                  <NotFound default subject="daemon" />
                  <Daemons.New path="add" />
                  <OpenedDaemonWrapper path=":daemonId">
                    <Daemons.Details path="/" />
                    <Daemons.Edit path="edit" />
                  </OpenedDaemonWrapper>
                  <EnvironmentDaemonsWrapper path="/">
                    <Daemons.Summary path="/" />
                  </EnvironmentDaemonsWrapper>
                </BaseWrapper>

                <BaseWrapper path="ssh-keys">
                  <NotFound default subject="SSH key" />
                  <SSHKeys.New path="add" />
                  <OpenedSSHKeyWrapper path=":sshKeyId">
                    <SSHKeys.Details path="/" />
                  </OpenedSSHKeyWrapper>
                  <EnvironmentSSHKeysWrapper path="/">
                    <SSHKeys.Summary path="/" />
                  </EnvironmentSSHKeysWrapper>
                </BaseWrapper>

                <BaseWrapper path="services">
                  <NotFound default subject="service" />
                  <Services.New path="add" />
                  <OpenedServiceWrapper path=":serviceId">
                    <Services.Details path="/" />
                  </OpenedServiceWrapper>
                  <EnvironmentServicesWrapper path="/">
                    <Services.Summary path="/" />
                  </EnvironmentServicesWrapper>
                </BaseWrapper>

                <BaseWrapper path="cronjobs">
                  <NotFound default subject="cronjob" />
                  <CronJobs.New path="add" />
                  <OpenedCronJobWrapper path=":cronjobId">
                    <CronJobs.Details path="/" />
                    <CronJobs.Edit path="edit" />
                  </OpenedCronJobWrapper>
                  <EnvironmentCronJobsWrapper path="/">
                    <CronJobs.Summary path="/" />
                  </EnvironmentCronJobsWrapper>
                </BaseWrapper>

                <BaseWrapper path="applications">
                  <NotFound default subject="application" />
                  <Applications.New path="add" />
                  <EnvironmentApplicationsWrapper path="/">
                    <Applications.Summary path="/" />
                  </EnvironmentApplicationsWrapper>

                  <OpenedApplicationWrapper path=":applicationId">
                    <Applications.Details path="/" />
                    <Applications.Edit path="edit" />

                    <SSL.New path="ssl" />
                    <Deploy.New path="deploy" />

                    <BaseWrapper path="deployments">
                      <NotFound default subject="deployments" />
                      <ApplicationDeploymentsWrapper path="/">
                        <Deployments.Summary path="/" />
                      </ApplicationDeploymentsWrapper>
                    </BaseWrapper>

                    <ApplicationPipelinesWrapper path="pipeline">
                      <NotFound default subject="pipeline" />
                      <Pipeline.Summary path="/" />
                      <Pipeline.New path="add" />
                    </ApplicationPipelinesWrapper>

                    <BaseWrapper path="variables">
                      <NotFound default subject="variables" />
                      <Variables.New path="add" />
                      <VariableWrapper path=":variableId">
                        <Variables.Edit path="edit" />
                      </VariableWrapper>
                      <ApplicationVariablesWrapper path="/">
                        <Variables.Summary path="/" />
                      </ApplicationVariablesWrapper>
                    </BaseWrapper>
                  </OpenedApplicationWrapper>
                </BaseWrapper>
              </OpenedEnvironmentWrapper>
            </BaseWrapper>
          </OpenedProjectWrapper>
        </PrivateRouteWrapper>

        {/* This is temporary redirect for a removed route, until we have removed all references to it */}
        <Redirect
          noThrow
          from="/projects/:projectId"
          to="/projects/:projectId/environments"
        />

        <Redirect noThrow from="*" to="/projects" />
      </ReachRouter>
    </Suspense>
  )
}

export default Router
