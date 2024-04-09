import React, { Suspense, useEffect } from 'react'

import { Router as ReachRouter, Redirect, useParams } from '@reach/router'
import PropTypes from 'prop-types'
import { SWRConfig } from 'swr'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import * as Forms from 'src/components/Forms'
import Container from 'src/components/Forms/Container'
import LoadingForm from 'src/components/Forms/Loading'
import { HelpCenter } from 'src/components/HelpCenter'
import LoadStarship from 'src/components/LoadStarship'
import LoadingTable from 'src/components/Table/Loading'
import { ViewDetailsLoading } from 'src/components/ViewDetails/Loading'
import { paths } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import { CardLoadEffectGenerator } from 'src/helpers/loadEffectGenerator'
import { buildPageTitleFromUrl, setPageTitle } from 'src/helpers/pageTitle'
import { useNotifications } from 'src/hooks/notification'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'
import useLocation from 'src/hooks/useLocation'
import NotFound from 'src/pages/404'
import Account from 'src/pages/Account'
import Actions from 'src/pages/Actions'
import Applications from 'src/pages/Applications'
import Deployments from 'src/pages/Applications/Deployments'
import SSL from 'src/pages/Applications/SSL'
import ConfigurationFiles from 'src/pages/ConfigurationFiles'
import CronJobs from 'src/pages/CronJobs'
import Daemons from 'src/pages/Daemons'
import Environments from 'src/pages/Environments'
import EnvironmentTeams from 'src/pages/Environments/Teams'
import NetworkRules from 'src/pages/NetworkRules'
import { Networks } from 'src/pages/Networks'
import Pipelines from 'src/pages/Pipelines'
import PipelineSteps from 'src/pages/Pipelines/Steps'
import BillingAndPlans from 'src/pages/Profile/BillingAndPlans'
import CloudProviders from 'src/pages/Profile/CloudProviders'
import SourceProviders from 'src/pages/Profile/SourceProviders'
import Projects from 'src/pages/Projects'
import Resources from 'src/pages/Resources'
import Roles from 'src/pages/Roles'
import Servers from 'src/pages/Servers'
import Services from 'src/pages/Services'
import SSHKeys from 'src/pages/SSHKeys'
import { Subnet } from 'src/pages/Subnets'
import Teams from 'src/pages/Teams'
import Variables from 'src/pages/Variables'
import VirtualHost from 'src/pages/VirtualHost'
import { useAuth } from 'src/redux/auth'
import { LogoutType } from 'src/redux/auth/reducer'
import { useRoutes } from 'src/redux/routes'
import PrivatePage from 'src/router/templates/PrivatePage'
import ApplicationDeploymentsWrapper from 'src/router/wrappers/ApplicationDeploymentsWrapper'
import OpenedApplicationWrapper from 'src/router/wrappers/OpenedApplicationWrapper'
import OpenedCronJobWrapper from 'src/router/wrappers/OpenedCronJobWrapper'
import OpenedDaemonWrapper from 'src/router/wrappers/OpenedDaemonWrapper'
import OpenedEnvironmentWrapper from 'src/router/wrappers/OpenedEnvironmentWrapper'
import OpenedNetworkRuleWrapper from 'src/router/wrappers/OpenedNetworkRuleWrapper'
import OpenedProjectWrapper from 'src/router/wrappers/OpenedProjectWrapper'
import OpenedServerWrapper from 'src/router/wrappers/OpenedServerWrapper'
import OpenedServiceWrapper from 'src/router/wrappers/OpenedServiceWrapper'
import OpenedSSHKeyWrapper from 'src/router/wrappers/OpenedSSHKeyWrapper'
import ProjectsWrapper from 'src/router/wrappers/ProjectsWrapper'
import PublicWrapper from 'src/router/wrappers/PublicWrapper'
import useGlobalConfig from 'src/services/useGlobalConfiguration'

const RouteWrapperProps = {
  as: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.node,
  ]),
  fallback: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.node,
  ]),
}

const PUBLIC_ROUTES = [
  { component: Account.Login, path: 'signin' },
  { component: Account.SignUp, path: 'signup' },
  { component: Account.ForgotPassword, path: 'forgot-password' },
  { component: Account.AccountVerify, path: 'account/verify' },
]

const trackPageView = (pageName) => {
  const previousPageTitle = document.title
  const newPageTitle = buildPageTitleFromUrl(pageName)

  if (newPageTitle !== previousPageTitle) {
    setPageTitle(newPageTitle)
    Analytics.trackPageView()
  }
}

function App({ children, location }) {
  const { isLogged } = useAuth()
  const values = useGlobalConfig()
  const { data: isProjectOwner } = useIsProjectOwner()
  const { requireUserPayment, paymentRequired } = useAuth()
  const { navigate } = useLocation()
  const { notifyError } = useNotifications()

  const isPrivateRoute =
    new RegExp(
      `^/(${PUBLIC_ROUTES.map(({ path }) => path).join('|')})/?$`
    ).test(location.pathname) === false

  // This `App` method is called multiple times for each route, should be
  // called only once(?)
  trackPageView(location.pathname)
  useEffect(() => {
    if (paymentRequired.isPaymentRequired) {
      if (isProjectOwner) {
        navigate('/profile/billing', { state: { failed_operation: true } })
      } else {
        notifyError(
          "Operation could not be completed. Not enough credits on project's owner account. Project owner must update the active subscription plan."
        )
      }
    }
    return () => requireUserPayment({ isPaymentRequired: false })
  }, [
    paymentRequired.isPaymentRequired,
  ])

  return (
    <SWRConfig value={values}>
      {isLogged && isPrivateRoute ? (
        <PrivatePage>
          <HelpCenter />
          {children}
        </PrivatePage>
      ) : (
        children
      )}
    </SWRConfig>
  )
}

function PublicRouteWrapper({ as: Component, fallback, ...props }) {
  const fallbackComponent = fallback || <LoadStarship />
  const { isLogged } = useAuth()
  const isVerifyAccount = location.pathname.includes('account/verify')
  if (isLogged && !isVerifyAccount) {
    const previousPathname = props.location.state?.previous_pathname
    const previousSearch = props.location.state?.previous_search
    const redirectTo =
      props.location.state?.redirect_to ||
      previousPathname ||
      previousSearch ||
      '/'
    if (redirectTo) {
      return (
        <Redirect
          noThrow
          to={redirectTo}
          location={{ search: previousSearch }}
        />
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
  const {
    routes: { params: paramsRedux },
    setPath,
  } = useRoutes()
  // TODO: this is a workaround for an issue with @reach-router
  // It was supposed to use the useParams hook, but it returns null
  // on PrivatePage component, it's recommended to migrate to
  // react router v6
  if (JSON.stringify(paramsRedux) !== JSON.stringify(params)) {
    setPath(params)
  }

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
function Router() {
  return (
    <Suspense fallback={<LoadStarship fullContainer />}>
      <ReachRouter>
        <App path="/">
          {PUBLIC_ROUTES.map(({ component, path }) => (
            <PublicRouteWrapper
              as={component}
              path={path}
              key={path}
            />
          ))}

          <PrivateRouteWrapper
            as={PublicWrapper}
            path="profile"
          >
            <RouteWrapper
              path="billing"
              Component={BillingAndPlans.Summary}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />
            {paths.profile.resources.summary.map((path) => (
              <RouteWrapper
                path={path}
                Component={Resources.Summary}
                fallback={<ViewDetailsLoading />}
              />
            ))}
            <PrivateRouteWrapper
              as={PublicWrapper}
              path="source-providers"
            >
              <RouteWrapper
                path=":sourceProviderId"
                Component={SourceProviders.Details}
                fallback={<ViewDetailsLoading />}
              />
              <RouteWrapper
                path="add"
                Component={SourceProviders.New}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />
              <RouteWrapper
                path=":sourceProviderId/remove"
                Component={SourceProviders.Remove}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />
            </PrivateRouteWrapper>

            <PublicWrapper path="cloud-providers">
              <NotFound
                default
                subject="cloud provider"
              />
              <RouteWrapper
                path="add"
                Component={CloudProviders.New}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />
              <RouteWrapper
                path=":credentialId/remove"
                Component={CloudProviders.Remove}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />
              <RouteWrapper
                path=":credentialId"
                Component={CloudProviders.Details}
                fallback={<ViewDetailsLoading />}
              />
            </PublicWrapper>
          </PrivateRouteWrapper>

          <PrivateRouteWrapper
            as={PublicWrapper}
            path="/actions"
          >
            <NotFound
              default
              subject="action"
            />

            <RouteWrapper
              path=":actionId"
              Component={Actions.Details}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />
          </PrivateRouteWrapper>

          {/* [!] The projects/add is outside the /projects route wrapper because
          ReachRouter can't distinguish '/add' from '/:projectId' then we end up at the edit route and
        being redirected back to /projects */}
          <PrivateRouteWrapper
            as={PublicWrapper}
            path="/projects/add"
          >
            <NotFound
              default
              subject="projects"
            />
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

          <PrivateRouteWrapper
            as={ProjectsWrapper}
            path="projects"
          >
            <NotFound
              default
              subject="projects"
            />
            <RouteWrapper
              path="/"
              Component={Projects.Summary}
              fallback={<CardLoadEffectGenerator numberOfCards={3} />}
            />

            <OpenedProjectWrapper path=":projectId">
              <NotFound
                default
                subject="project"
              />
              <RouteWrapper
                path="/"
                Component={Projects.Dashboard}
                fallback={<CardLoadEffectGenerator numberOfCards={3} />}
              />
              <RouteWrapper
                path="edit"
                Component={Projects.Edit}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />
              <RouteWrapper
                path="/:collection/:collectionId/remove"
                Component={Forms.Remove}
              />
              <RouteWrapper
                path="/:collection/:collectionId/:resourceType/:resourceId/remove"
                Component={Forms.Remove}
              />
              <RouteWrapper
                path="/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/remove"
                Component={Forms.Remove}
              />
              <RouteWrapper
                path="/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/:childSubResourceType/:childSubResourceId/remove"
                Component={Forms.Remove}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />
              <RouteWrapper
                path="/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/:childSubResourceType/:childSubResourceId/:subChildSubResourceType/:subChildSubResourceId/remove"
                Component={Forms.Remove}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />

              <RouteWrapper
                path="teams/add"
                Component={Teams.New}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />

              <PrivateRouteWrapper
                as={ProjectsWrapper}
                path="teams/:teamId"
              >
                <NotFound
                  default
                  subject="teams"
                />

                <RouteWrapper
                  path="/"
                  Component={Resources.Details}
                  fallback={<ViewDetailsLoading />}
                />

                <RouteWrapper
                  path="edit"
                  Component={Teams.Edit}
                  fallback={<CardLoadEffectGenerator numberOfCards={3} />}
                />

                <RouteWrapper
                  path=":resourceType"
                  Component={Resources.Summary}
                  fallback={<ViewDetailsLoading />}
                />

                <RouteWrapper
                  path="invitations/add"
                  Component={Teams.MembersNew}
                  fallback={
                    <Container>
                      <LoadingForm />
                    </Container>
                  }
                />

                <RouteWrapper
                  path="members/:teamMemberId"
                  Component={Resources.Details}
                  fallback={<ViewDetailsLoading />}
                />
              </PrivateRouteWrapper>

              <RouteWrapper
                path="roles/:roleId"
                Component={Resources.Details}
                fallback={<ViewDetailsLoading />}
              />
              <RouteWrapper
                path="roles/add"
                Component={Roles.New}
              />
              <RouteWrapper
                path="roles/:roleId/edit"
                Component={Roles.Edit}
              />

              <RouteWrapper
                path="environments"
                Component={Environments.Summary}
                fallback={<CardLoadEffectGenerator numberOfCards={3} />}
              />
              <RouteWrapper
                path="teams"
                Component={Teams.Summary}
                fallback={<CardLoadEffectGenerator numberOfCards={3} />}
              />
              <RouteWrapper
                path=":resourceType"
                Component={Resources.Summary}
                fallback={<ViewDetailsLoading />}
              />

              <PrivateRouteWrapper
                as={ProjectsWrapper}
                path="environments"
              >
                <NotFound
                  default
                  subject="environments"
                />
                <RouteWrapper
                  path="/archived"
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
                  <NotFound
                    default
                    subject="environment"
                  />
                  <RouteWrapper
                    path="/"
                    Component={Environments.Modules}
                    fallback={<CardLoadEffectGenerator numberOfCards={8} />}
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
                  <RouteWrapper
                    path="unarchive"
                    Component={Environments.Unarchive}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path="archive"
                    Component={Environments.Archive}
                    fallback={<ViewDetailsLoading />}
                  />

                  {/* Virtual Hosts */}
                  <RouteWrapper
                    path={paths.environments.virtual_hosts.add}
                    Component={VirtualHost.New}
                    fallback={
                      <Container>
                        <LoadingForm />
                      </Container>
                    }
                  />
                  <RouteWrapper
                    path={paths.environments.virtual_hosts.edit}
                    Component={VirtualHost.Edit}
                    fallback={
                      <Container>
                        <LoadingForm />
                      </Container>
                    }
                  />
                  {/* Resource - Variables */}
                  <RouteWrapper
                    path={paths.environments.variables.add}
                    Component={Variables.New}
                    fallback={
                      <Container>
                        <LoadingForm />
                      </Container>
                    }
                  />
                  <RouteWrapper
                    path={paths.environments.variables.edit}
                    Component={Variables.Edit}
                    fallback={
                      <Container>
                        <LoadingForm />
                      </Container>
                    }
                  />

                  {/* Resource - Config Files */}
                  <RouteWrapper
                    path={paths.environments.files.add}
                    Component={ConfigurationFiles.New}
                    fallback={
                      <Container>
                        <LoadingForm />
                      </Container>
                    }
                  />
                  <RouteWrapper
                    path={paths.environments.files.edit}
                    Component={ConfigurationFiles.Edit}
                    fallback={
                      <Container>
                        <LoadingForm />
                      </Container>
                    }
                  />

                  {/* RedirectToDetails routes */}
                  <RouteWrapper
                    path="subnets/:subnetId"
                    Component={Subnet.RedirectToDetails}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path="ssl-certificates/:sslCertificateId"
                    Component={SSL.RedirectToDetails}
                    fallback={<ViewDetailsLoading />}
                  />
                  {/* Environment Resource Add routes */}
                  {[
                    {
                      path: 'networks/:networkId/subnets/add',
                      Component: Subnet.New,
                    },
                    {
                      path: 'networks/add',
                      Component: Networks.New,
                    },
                    {
                      path: 'team-memberships/add',
                      Component: EnvironmentTeams.New,
                    },
                    { path: 'network-rules/add', Component: NetworkRules.New },
                    { path: 'servers/add', Component: Servers.New },
                    { path: 'daemons/add', Component: Daemons.New },
                    { path: 'ssh-keys/add', Component: SSHKeys.New },
                    { path: 'services/add', Component: Services.New },
                    { path: 'cronjobs/add', Component: CronJobs.New },
                    { path: 'applications/add', Component: Applications.New },
                    {
                      path: 'applications/:applicationId/ssl-certificates/add',
                      Component: SSL.New,
                    },
                  ].map((props) => (
                    <RouteWrapper
                      {...props}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                  ))}
                  {/** Actions */}
                  {paths.environments.actions.summary.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={Actions.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.actions} />
                      }
                    />
                  ))}
                  {/** Resources */}
                  {paths.environments.resources.details.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={Resources.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {paths.environments.resources.summary.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={Resources.Summary}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {paths.environments.resources.link.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={Forms.LinkResource}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {paths.environments.resources.unlink.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={Forms.UnlinkResource}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {/* Pipelines */}
                  {paths.environments.pipelines.run.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={Pipelines.Run}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                  ))}
                  {paths.environments.pipelines.new.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={Pipelines.New}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {paths.environments.pipelines.edit.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={Pipelines.Edit}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {/* Pipeline Steps */}
                  {paths.environments.pipelines.steps.summary.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={PipelineSteps.Summary}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {paths.environments.pipelines.steps.new.map((path) => (
                    <RouteWrapper
                      path={path}
                      Component={PipelineSteps.New}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="network-rules"
                  >
                    <NotFound
                      default
                      subject="network rules"
                    />
                    <OpenedNetworkRuleWrapper path=":networkRuleId">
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="servers"
                  >
                    <NotFound
                      default
                      subject="servers"
                    />
                    <OpenedServerWrapper path=":serverId">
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
                        path="/edit"
                        Component={Servers.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                    </OpenedServerWrapper>
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="daemons"
                  >
                    <NotFound
                      default
                      subject="daemon"
                    />
                    <OpenedDaemonWrapper path=":daemonId">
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="ssh-keys"
                  >
                    <NotFound
                      default
                      subject="SSH key"
                    />
                    <OpenedSSHKeyWrapper path=":sshKeyId">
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="services"
                  >
                    <NotFound
                      default
                      subject="service"
                    />
                    <OpenedServiceWrapper path=":serviceId">
                      <RouteWrapper
                        path="/edit"
                        Component={NotFound}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                    </OpenedServiceWrapper>
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="cronjobs"
                  >
                    <NotFound
                      default
                      subject="cronjob"
                    />
                    <OpenedCronJobWrapper path=":cronJobId">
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="ssl-certificates"
                  >
                    <NotFound
                      default
                      subject="ssl-certificates"
                    />
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="applications"
                  >
                    <NotFound
                      default
                      subject="application"
                    />
                    <OpenedApplicationWrapper path=":applicationId">
                      <RouteWrapper
                        path="edit"
                        Component={Applications.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />

                      <PrivateRouteWrapper
                        as={ProjectsWrapper}
                        path="deployments"
                      >
                        <NotFound
                          default
                          subject="deployments"
                        />
                        <ApplicationDeploymentsWrapper path="/">
                          <RouteWrapper
                            path="/"
                            Component={Deployments.Summary}
                            fallback={
                              <LoadingTable
                                cells={
                                  loadingTableCells.application_deployments
                                }
                              />
                            }
                          />
                        </ApplicationDeploymentsWrapper>
                      </PrivateRouteWrapper>
                    </OpenedApplicationWrapper>
                  </PrivateRouteWrapper>
                </OpenedEnvironmentWrapper>
              </PrivateRouteWrapper>
            </OpenedProjectWrapper>
          </PrivateRouteWrapper>

          <Redirect
            noThrow
            from="*"
            to="/projects"
          />
        </App>
      </ReachRouter>
    </Suspense>
  )
}

export default Router
