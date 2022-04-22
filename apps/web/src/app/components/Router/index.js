import React, { Suspense, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Router as ReachRouter, Redirect, useParams } from '@reach/router'
import { SWRConfig } from 'swr'

import { useAuth } from 'src/redux/auth'
import { useRoutes } from 'src/redux/routes'
import { LogoutType } from 'src/redux/auth/reducer'
import useGlobalConfig from 'src/services/useGlobalConfiguration'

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
import OpenedConfigFileWrapper from 'src/router/wrappers/OpenedConfigFileWrapper'
import OpenedVariableWrapper from 'src/router/wrappers/OpenedVariableWrapper'
import OpenedCloudProviderWrapper from 'src/router/wrappers/OpenedCloudProviderWrapper'
import ApplicationConfigurationFilesWrapper from 'src/router/wrappers/ApplicationConfigurationFilesWrapper'

// INFO Route pages
import NotFound from 'src/pages/404'

import Account from 'src/pages/Account'
import Servers from 'src/pages/Servers'
import Environments from 'src/pages/Environments'
import Members from 'src/pages/Environments/Members'
import Projects from 'src/pages/Projects'
import CronJobs from 'src/pages/CronJobs'
import SSHKeys from 'src/pages/SSHKeys'
import Daemons from 'src/pages/Daemons'
import NetworkRules from 'src/pages/NetworkRules'
import SourceProviders from 'src/pages/Profile/SourceProviders'
import Applications from 'src/pages/Applications'
import ConfigurationFiles from 'src/pages/Applications/ConfigurationFiles'
import Deployments from 'src/pages/Applications/Deployments'
import Deploy from 'src/pages/Applications/Deploy'
import Variables from 'src/pages/Applications/Variables'
import SSL from 'src/pages/Applications/SSL'
import Pipeline from 'src/pages/Applications/Pipeline'
import Services from 'src/pages/Services'
import CloudProviders from 'src/pages/Profile/CloudProviders'

import Container from 'src/components/Forms/Container'
import LoadingForm from 'src/components/Forms/Loading'
import LoadingTable from 'src/components/Table/Loading'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import LoadStarship from 'src/components/LoadStarship'

import ProgressViewerUtils from 'src/utils/ProgressViewerUtils'
import { CardLoadEffectGenerator } from 'src/helpers/loadEffectGenerator'

// INFO Template
import PrivatePage from 'src/router/templates/PrivatePage'

import loadingTableCells from 'src/assets/static/loadingTableCells'

const RouteWrapperProps = {
  as: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
  fallback: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
}

const PUBLIC_ROUTES = [
  { component: Account.Login, path: 'signin' },
  { component: Account.SignUp, path: 'signup' },
  { component: Account.ForgotPassword, path: 'forgot-password' },
  { component: Account.AccountVerify, path: 'account/verify' },
]

function App({ children, location }) {
  const { isLogged } = useAuth()
  const values = useGlobalConfig()
  const isPrivateRoute =
    new RegExp(
      `^/(${PUBLIC_ROUTES.map(({ path }) => path).join('|')})/?$`
    ).test(location.pathname) === false

  return (
    <SWRConfig value={values}>
      {isLogged && isPrivateRoute ? (
        <PrivatePage>{children}</PrivatePage>
      ) : (
        children
      )}
    </SWRConfig>
  )
}

function PublicRouteWrapper({ as: Component, fallback, ...props }) {
  const fallbackComponent = fallback || <LoadStarship />
  const { isLogged } = useAuth()

  if (isLogged) {
    const previousPathname = props.location.state?.previous_pathname
    const previousSearch = props.location.state?.previous_search
    const redirectTo =
      props.location.state?.redirect_to ||
      previousPathname ||
      previousSearch ||
      '/'
    if (redirectTo) {
      return (
        <Redirect noThrow to={redirectTo} location={{ search: '' }} replace />
      )
    }
  }

  return (
    <Suspense fallback={fallbackComponent}>
      <Component {...props} />
    </Suspense>
  )
}

PublicRouteWrapper.propTypes = RouteWrapperProps

function RouteWrapper({ Component, fallback, ...props }) {
  const params = useParams()
  const { setPath } = useRoutes()
  // TODO: this useEffect is a workaround for the issue with the @reachRouter
  // It was suposed to use the useParams hook, but it doesn't work, its recomended to migrate to react router v6
  useEffect(() => {
    setPath(params)
  }, [Component])

  const fallbackComponent = fallback || <LoadStarship />
  return (
    <Suspense fallback={fallbackComponent}>
      <Component {...props} />
    </Suspense>
  )
}

function PrivateRouteWrapper({ as: Component, fallback, ...props }) {
  const fallbackComponent = fallback || <LoadStarship />
  const { isLogged, previousLogoutType } = useAuth()

  if (!isLogged) {
    /*
      If the user initiated the previous logout, then PublicRouteWrapper will redirect him
      to "/projects" upon new login instead of sending him back to the last accessed in-app URL,
      that is what happens when the user is forcibly logged out
     */
    const redirectTo =
      previousLogoutType === LogoutType.UserInitiated
        ? { redirect_to: '/projects' }
        : {}
    return (
      <Redirect
        noThrow
        to="/signin"
        state={{
          previous_href: props.location.href,
          previous_pathname: props.location.pathname,
          previous_search: props.location.search,
          ...redirectTo,
        }}
        location={{ search: '' }}
        replace
      />
    )
  }

  return (
    <Suspense fallback={fallbackComponent}>
      <Component {...props} />
    </Suspense>
  )
}

PrivateRouteWrapper.propTypes = RouteWrapperProps

// INFO Routes
const Router = () => {
  return (
    <Suspense fallback={<LoadStarship fullContainer />}>
      <ReachRouter>
        <App path="/">
          {PUBLIC_ROUTES.map(({ component, path }) => (
            <PublicRouteWrapper as={component} path={path} />
          ))}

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
              <NotFound default subject="cloud provider" />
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

          {/* [!] The projects/add is outside the /projects route wrapper because
          ReachRouter can't distinguish '/add' from '/:projectId' then we end up at the edit route and
        being redirected back to /projects */}
          <PrivateRouteWrapper as={PublicWrapper} path="/projects/add">
            <NotFound default subject="projects" />
            <RouteWrapper
              path="/"
              Component={Projects.New}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />
          </PrivateRouteWrapper>

          <PrivateRouteWrapper as={ProjectsWrapper} path="projects">
            <NotFound default subject="projects" />
            <RouteWrapper
              path="/"
              Component={Projects.Summary}
              fallback={<CardLoadEffectGenerator numberOfCards={3} />}
            />

            <OpenedProjectWrapper path=":projectId">
              <NotFound default subject="project" />
              <RouteWrapper
                path="edit"
                Component={Projects.Edit}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />

              <PublicWrapper path="environments">
                <NotFound default subject="environments" />
                <RouteWrapper
                  path="/"
                  Component={Environments.Summary}
                  fallback={<CardLoadEffectGenerator numberOfCards={3} />}
                />
                <RouteWrapper
                  path="add"
                  Component={Environments.New}
                  fallback={
                    <Container>
                      <LoadingForm />
                    </Container>
                  }
                />

                <OpenedEnvironmentWrapper path=":environmentId">
                  <NotFound default subject="environment" />

                  <RouteWrapper
                    path="/"
                    Component={Environments.Modules}
                    fallback={<CardLoadEffectGenerator numberOfCards={7} />}
                  />
                  <RouteWrapper
                    path="edit"
                    Component={Environments.Edit}
                    fallback={
                      <Container>
                        <LoadingForm />
                      </Container>
                    }
                  />

                  <RouteWrapper path="/members/add/" Component={Members.New} />

                  <PublicWrapper path="members">
                    <RouteWrapper
                      path="/"
                      Component={Members.Summary}
                      fallback={
                        <LoadingTable
                          cells={loadingTableCells.environment_members}
                        />
                      }
                    />
                  </PublicWrapper>
                  <PublicWrapper path="network">
                    <NotFound default subject="network" />
                    <RouteWrapper
                      path="add"
                      Component={NetworkRules.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                    <OpenedNetworkRuleWrapper path=":networkId">
                      <RouteWrapper
                        path="/"
                        Component={NetworkRules.Details}
                        fallback={<ViewDetailsLoading />}
                      />
                      <RouteWrapper
                        path="edit"
                        Component={NetworkRules.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                    </OpenedNetworkRuleWrapper>
                    <EnvironmentNetworkRulesWrapper path="/">
                      <RouteWrapper
                        path="/"
                        Component={NetworkRules.Summary}
                        fallback={
                          <LoadingTable
                            cells={loadingTableCells.network_rules}
                          />
                        }
                      />
                    </EnvironmentNetworkRulesWrapper>
                  </PublicWrapper>

                  <PublicWrapper path="servers">
                    <NotFound default subject="servers" />
                    <RouteWrapper
                      path="add"
                      Component={Servers.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                    <OpenedServerWrapper path=":serverId">
                      <RouteWrapper
                        path="/"
                        Component={Servers.Details}
                        fallback={<ViewDetailsLoading />}
                      />
                      <RouteWrapper
                        path="/setup/"
                        Component={Servers.Setup}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                      <RouteWrapper
                        path="/redefine-connection/"
                        Component={Servers.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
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
                    <RouteWrapper
                      path="add"
                      Component={Daemons.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                    <OpenedDaemonWrapper path=":daemonId">
                      <RouteWrapper
                        path="/"
                        Component={Daemons.Details}
                        fallback={<ViewDetailsLoading />}
                      />
                      <RouteWrapper
                        path="edit"
                        Component={Daemons.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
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
                    <RouteWrapper
                      path="add"
                      Component={SSHKeys.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                    <OpenedSSHKeyWrapper path=":sshKeyId">
                      <RouteWrapper
                        path="/"
                        Component={SSHKeys.Details}
                        fallback={<ViewDetailsLoading />}
                      />
                      <RouteWrapper
                        path="/edit"
                        Component={SSHKeys.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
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
                    <RouteWrapper
                      path="add"
                      Component={Services.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                    <OpenedServiceWrapper path=":serviceId">
                      <RouteWrapper
                        path="/"
                        Component={Services.Details}
                        fallback={<ViewDetailsLoading />}
                      />
                      <RouteWrapper
                        path="/edit"
                        Component={Services.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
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
                    <RouteWrapper
                      path="add"
                      Component={CronJobs.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                    <OpenedCronJobWrapper path=":cronjobId">
                      <RouteWrapper
                        path="/"
                        Component={CronJobs.Details}
                        fallback={<ViewDetailsLoading />}
                      />
                      <RouteWrapper
                        path="edit"
                        Component={CronJobs.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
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
                    <RouteWrapper
                      path="add"
                      Component={Applications.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                    <EnvironmentApplicationsWrapper path="/">
                      <RouteWrapper
                        path="/"
                        Component={Applications.Summary}
                        fallback={
                          <LoadingTable
                            cells={loadingTableCells.applications}
                          />
                        }
                      />
                    </EnvironmentApplicationsWrapper>

                    <OpenedApplicationWrapper path=":applicationId">
                      <RouteWrapper
                        path="/"
                        Component={Applications.Details}
                        fallback={<ViewDetailsLoading />}
                      />
                      <RouteWrapper
                        path="edit"
                        Component={Applications.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                      <RouteWrapper
                        path="ssl"
                        Component={SSL.New}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                      <RouteWrapper
                        path="deploy"
                        Component={Deploy.New}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />

                      <PublicWrapper path="deployments">
                        <NotFound default subject="deployments" />
                        <ApplicationDeploymentsWrapper path="/">
                          <RouteWrapper
                            path="/"
                            Component={Deployments.Summary}
                            fallback={
                              <LoadingTable
                                cells={
                                  loadingTableCells.application_deploymnets
                                }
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
                        <RouteWrapper
                          path="add"
                          Component={Pipeline.New}
                          fallback={
                            <Container>
                              <LoadingForm />
                            </Container>
                          }
                        />
                      </ApplicationPipelinesWrapper>

                      <PublicWrapper path="variables">
                        <NotFound default subject="variables" />
                        <RouteWrapper
                          path="add"
                          Component={Variables.New}
                          fallback={
                            <Container>
                              <LoadingForm />
                            </Container>
                          }
                        />
                        <OpenedVariableWrapper path=":variableId">
                          <RouteWrapper
                            path="edit"
                            Component={Variables.Edit}
                            fallback={
                              <Container>
                                <LoadingForm />
                              </Container>
                            }
                          />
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
                      <PublicWrapper path="files">
                        <NotFound default subject="configuration-files" />
                        <RouteWrapper
                          path="add"
                          Component={ConfigurationFiles.New}
                          fallback={
                            <Container>
                              <LoadingForm />
                            </Container>
                          }
                        />
                        <OpenedConfigFileWrapper path=":configFileId">
                          <RouteWrapper
                            path="edit"
                            Component={ConfigurationFiles.Edit}
                            fallback={
                              <Container>
                                <LoadingForm />
                              </Container>
                            }
                          />
                        </OpenedConfigFileWrapper>
                        <ApplicationConfigurationFilesWrapper path="/">
                          <RouteWrapper
                            path="/"
                            Component={ConfigurationFiles.Summary}
                            fallback={
                              <LoadingTable
                                cells={
                                  loadingTableCells.application_config_files
                                }
                              />
                            }
                          />
                        </ApplicationConfigurationFilesWrapper>
                      </PublicWrapper>
                    </OpenedApplicationWrapper>
                  </PublicWrapper>
                </OpenedEnvironmentWrapper>
              </PublicWrapper>
            </OpenedProjectWrapper>
          </PrivateRouteWrapper>

          {/* This is temporary redirect for a removed route, until we have removed all references to it */}
          <Redirect
            noThrow
            from="/projects/:projectId"
            to="/projects/:projectId/environments"
          />

          <Redirect noThrow from="*" to="/projects" />
        </App>
      </ReachRouter>
    </Suspense>
  )
}

export default Router
