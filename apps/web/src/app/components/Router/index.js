import React, { Suspense } from 'react'
import PropTypes from 'prop-types'
import { Router as ReachRouter, Redirect } from '@reach/router'

import { useAuth } from 'src/redux/auth'

// INFO Route Wrappers
import ProjectsWrapper from 'src/router/wrappers/ProjectsWrapper'
import OpenedProjectWrapper from 'src/router/wrappers/OpenedProjectWrapper'
import PublicWrapper from 'src/router/wrappers/PublicWrapper'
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
import OpenedVariableWrapper from 'src/router/wrappers/OpenedVariableWrapper'
import OpenedCloudProviderWrapper from 'src/router/wrappers/OpenedCloudProviderWrapper'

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
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import LoadStarship from 'src/components/LoadStarship'

import ProgressViewerUtils from 'src/utils/ProgressViewerUtils'

import { CardLoadEffectGenerator } from 'src/helpers/loadEffectGenerator'

// INFO Template
import PrivatePage from 'src/router/templates/PrivatePage'

import LoadingTable from 'src/components/Table/Loading'
import loadingTableCells from 'src/assets/static/loadingTableCells'

const RouteWrapperProps = {
  as: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
  fallback: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
}

function PublicRouteWrapper({ as: Component, fallback, ...props }) {
  const fallbackComponent = fallback || <LoadStarship />
  const { isLogged } = useAuth()

  if (isLogged) {
    const previousPathname = props.location.state?.previous_pathname
    const previousSearch = props.location.state?.previous_search
    const redirectTo = previousPathname + (previousSearch || '')
    const pathName = redirectTo || '/projects'
    return <Redirect noThrow to={pathName} />
  }

  return (
    <Suspense fallback={fallbackComponent}>
      <Component {...props} />
    </Suspense>
  )
}

PublicRouteWrapper.propTypes = RouteWrapperProps

function RouteWrapper({ Component, fallback, ...props }) {
  const fallbackComponent = fallback || <LoadStarship />
  return (
    <Suspense fallback={fallbackComponent}>
      <Component {...props} />
    </Suspense>
  )
}

function PrivateRouteWrapper({ as: Component, fallback, ...props }) {
  const fallbackComponent = fallback || <LoadStarship />
  const { isLogged } = useAuth()

  if (!isLogged) {
    return (
      <Redirect
        noThrow
        to="/login"
        state={{
          previous_href: props.location.href,
          previous_pathname: props.location.pathname,
          previous_search: props.location.search,
        }}
        location={{ search: '' }}
        replace
      />
    )
  }

  return (
    isLogged && (
      <PrivatePage>
        <Suspense fallback={fallbackComponent}>
          <Component {...props} />
        </Suspense>
      </PrivatePage>
    )
  )
}

PrivateRouteWrapper.propTypes = RouteWrapperProps

// INFO Routes
const Router = () => {
  return (
    <Suspense fallback={<LoadStarship fullContainer />}>
      <ReachRouter>
        <PublicRouteWrapper as={Login} path="login" />
        <PublicRouteWrapper as={SignUp} path="signup" />

        <PublicRouteWrapper as={ForgotPassword} path="/forgot-password" />
        <PublicRouteWrapper
          as={ConfirmSubscription}
          path="/profile/confirm-subscription"
        />
        <PublicRouteWrapper as={ResetPassword} path="/profile/reset-password" />

        <PrivateRouteWrapper as={PublicWrapper} path="profile">
          <PublicWrapper path="source-providers">
            <NotFound default subject="source provider" />
            <RouteWrapper
              path="/"
              Component={SourceProviders.Summary}
              fallback={
                <LoadingTable cells={loadingTableCells.source_providers} />
              }
            />
            <SourceProviders.New path="/add" />
            <SourceProviders.Details path=":sourceProviderId" />
          </PublicWrapper>

          <PublicWrapper path="cloud-providers">
            <RouteWrapper
              path="/"
              Component={CloudProviders.Summary}
              fallback={
                <LoadingTable cells={loadingTableCells.cloud_providers} />
              }
            />

            <CloudProviders.New path="add" />

            <OpenedCloudProviderWrapper path=":credentialId">
              <CloudProviders.Details path="/" />
            </OpenedCloudProviderWrapper>
          </PublicWrapper>
        </PrivateRouteWrapper>

        <PrivateRouteWrapper as={PublicWrapper} path="/actions">
          <NotFound default subject="action" />
          <ProgressViewerUtils path=":actionId" />
        </PrivateRouteWrapper>

        <PrivateRouteWrapper as={ProjectsWrapper} path="projects">
          <RouteWrapper
            path="/"
            Component={Projects.Summary}
            fallback={<CardLoadEffectGenerator numberOfCards={3} />}
          />

          <OpenedProjectWrapper path=":projectId">
            <NotFound default subject="project" />
            <Projects.Edit path="edit" />

            <PublicWrapper path="environments">
              <NotFound default subject="environment" />
              <RouteWrapper
                path="/"
                Component={Environments.Summary}
                fallback={<CardLoadEffectGenerator numberOfCards={3} />}
              />
              <Environments.New path="add" />

              <OpenedEnvironmentWrapper path=":environmentId">
                <Environments.Modules path="/" />
                <Environments.Edit path="edit" />

                <PublicWrapper path="network">
                  <NotFound default subject="network" />
                  <NetworkRules.New path="add" />
                  <OpenedNetworkRuleWrapper path=":networkId">
                    <RouteWrapper
                      path="/"
                      Component={NetworkRules.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                  </OpenedNetworkRuleWrapper>
                  <EnvironmentNetworkRulesWrapper path="/">
                    <RouteWrapper
                      path="/"
                      Component={NetworkRules.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.network_rules} />
                      }
                    />
                  </EnvironmentNetworkRulesWrapper>
                </PublicWrapper>

                <PublicWrapper path="servers">
                  <NotFound default subject="servers" />
                  <Servers.New path="add" />
                  <OpenedServerWrapper path=":serverId">
                    <RouteWrapper
                      path="/"
                      Component={Servers.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                    <Servers.Setup path="/setup/" />
                    <Servers.Edit path="/redefine-connection/" />
                  </OpenedServerWrapper>
                  <EnvironmentServersWrapper path="/">
                    <RouteWrapper
                      path="/"
                      Component={Servers.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.servers} />
                      }
                    />
                  </EnvironmentServersWrapper>
                </PublicWrapper>

                <PublicWrapper path="daemons">
                  <NotFound default subject="daemon" />
                  <Daemons.New path="add" />
                  <OpenedDaemonWrapper path=":daemonId">
                    <RouteWrapper
                      path="/"
                      Component={Daemons.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                    <Daemons.Edit path="edit" />
                  </OpenedDaemonWrapper>
                  <EnvironmentDaemonsWrapper path="/">
                    <RouteWrapper
                      path="/"
                      Component={Daemons.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.daemons} />
                      }
                    />
                  </EnvironmentDaemonsWrapper>
                </PublicWrapper>

                <PublicWrapper path="ssh-keys">
                  <NotFound default subject="SSH key" />
                  <SSHKeys.New path="add" />
                  <OpenedSSHKeyWrapper path=":sshKeyId">
                    <RouteWrapper
                      path="/"
                      Component={SSHKeys.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                  </OpenedSSHKeyWrapper>
                  <EnvironmentSSHKeysWrapper path="/">
                    <RouteWrapper
                      path="/"
                      Component={SSHKeys.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.ssh_keys} />
                      }
                    />
                  </EnvironmentSSHKeysWrapper>
                </PublicWrapper>

                <PublicWrapper path="services">
                  <NotFound default subject="service" />
                  <Services.New path="add" />
                  <OpenedServiceWrapper path=":serviceId">
                    <RouteWrapper
                      path="/"
                      Component={Services.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                  </OpenedServiceWrapper>
                  <EnvironmentServicesWrapper path="/">
                    <RouteWrapper
                      path="/"
                      Component={Services.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.services} />
                      }
                    />
                  </EnvironmentServicesWrapper>
                </PublicWrapper>

                <PublicWrapper path="cronjobs">
                  <NotFound default subject="cronjob" />
                  <CronJobs.New path="add" />
                  <OpenedCronJobWrapper path=":cronjobId">
                    <RouteWrapper
                      path="/"
                      Component={CronJobs.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                    <CronJobs.Edit path="edit" />
                  </OpenedCronJobWrapper>
                  <EnvironmentCronJobsWrapper path="/">
                    <RouteWrapper
                      path="/"
                      Component={CronJobs.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.cronjobs} />
                      }
                    />
                  </EnvironmentCronJobsWrapper>
                </PublicWrapper>

                <PublicWrapper path="applications">
                  <NotFound default subject="application" />
                  <Applications.New path="add" />
                  <EnvironmentApplicationsWrapper path="/">
                    <RouteWrapper
                      path="/"
                      Component={Applications.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.applications} />
                      }
                    />
                  </EnvironmentApplicationsWrapper>

                  <OpenedApplicationWrapper path=":applicationId">
                    <RouteWrapper
                      path="/"
                      Component={Applications.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                    <Applications.Edit path="edit" />

                    <SSL.New path="ssl" />
                    <Deploy.New path="deploy" />

                    <PublicWrapper path="deployments">
                      <NotFound default subject="deployments" />
                      <ApplicationDeploymentsWrapper path="/">
                        <RouteWrapper
                          path="/"
                          Component={Deployments.Summary}
                          fallback={
                            <LoadingTable
                              cells={loadingTableCells.application_deploymnets}
                            />
                          }
                        />
                      </ApplicationDeploymentsWrapper>
                    </PublicWrapper>

                    <ApplicationPipelinesWrapper path="pipeline">
                      <NotFound default subject="pipeline" />
                      <RouteWrapper
                        path="/"
                        Component={Pipeline.Summary}
                        fallback={
                          <LoadingTable
                            cells={loadingTableCells.application_pipelines}
                          />
                        }
                      />
                      <Pipeline.New path="add" />
                    </ApplicationPipelinesWrapper>

                    <PublicWrapper path="variables">
                      <NotFound default subject="variables" />
                      <Variables.New path="add" />
                      <OpenedVariableWrapper path=":variableId">
                        <Variables.Edit path="edit" />
                      </OpenedVariableWrapper>
                      <ApplicationVariablesWrapper path="/">
                        <RouteWrapper
                          path="/"
                          Component={Variables.Summary}
                          fallback={
                            <LoadingTable
                              cells={loadingTableCells.application_variables}
                            />
                          }
                        />
                      </ApplicationVariablesWrapper>
                    </PublicWrapper>
                  </OpenedApplicationWrapper>
                </PublicWrapper>
              </OpenedEnvironmentWrapper>
            </PublicWrapper>
          </OpenedProjectWrapper>
        </PrivateRouteWrapper>

        {/* [!] The projects/add is outside the /projects route wrapper because
          ReachRouter can't distinguish '/add' from '/:projectId' then we end up at the edit route and
          being redirected back to /projects */}
        <PrivateRouteWrapper as={PublicWrapper} path="/projects/add">
          <Projects.New path="/" />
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
