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
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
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
import TeamsInvitations from 'src/pages/TeamsInvitations'
import Variables from 'src/pages/Variables'
import { useAuth } from 'src/redux/auth'
import { LogoutType } from 'src/redux/auth/reducer'
import { useRoutes } from 'src/redux/routes'
import PrivatePage from 'src/router/templates/PrivatePage'
import ApplicationDeploymentsWrapper from 'src/router/wrappers/ApplicationDeploymentsWrapper'
import EnvironmentApplicationsWrapper from 'src/router/wrappers/EnvironmentApplicationsWrapper'
import EnvironmentCronJobsWrapper from 'src/router/wrappers/EnvironmentCronJobsWrapper'
import EnvironmentDaemonsWrapper from 'src/router/wrappers/EnvironmentDaemonsWrapper'
import EnvironmentNetworkRulesWrapper from 'src/router/wrappers/EnvironmentNetworkRulesWrapper'
import EnvironmentServersWrapper from 'src/router/wrappers/EnvironmentServersWrapper'
import EnvironmentServicesWrapper from 'src/router/wrappers/EnvironmentServicesWrapper'
import EnvironmentSSHKeysWrapper from 'src/router/wrappers/EnvironmentSSHKeysWrapper'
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
  const { setPath } = useRoutes()
  // TODO: this useEffect is a workaround for the issue with the @reachRouter
  // It was supposed to use the useParams hook, but it doesn't work, its recommended to migrate to react router v6
  useEffect(() => {
    setPath(params)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    Component,
  ])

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
            <PrivateRouteWrapper
              as={PublicWrapper}
              path="source-providers"
            >
              <RouteWrapper
                path="/"
                Component={SourceProviders.Summary}
                fallback={
                  <LoadingTable cells={loadingTableCells.source_providers} />
                }
              />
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
                path="/"
                Component={CloudProviders.Summary}
                fallback={
                  <LoadingTable cells={loadingTableCells.cloud_providers} />
                }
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

            <PrivateRouteWrapper
              as={PublicWrapper}
              path="teams"
            >
              <NotFound
                default
                subject="cloud provider"
              />
              <RouteWrapper
                path="/invitations"
                Component={TeamsInvitations.Summary}
                fallback={
                  <LoadingTable
                    cells={loadingTableCells.profile_teams_invitations}
                  />
                }
              />
            </PrivateRouteWrapper>

            <PrivateRouteWrapper
              as={PublicWrapper}
              path="billing"
            >
              <NotFound
                default
                subject="billing"
              />

              <RouteWrapper
                path="/"
                Component={BillingAndPlans.Summary}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />
            </PrivateRouteWrapper>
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
                path="/"
                Component={Projects.Dashboard}
                fallback={<CardLoadEffectGenerator numberOfCards={3} />}
              />

              <PrivateRouteWrapper
                as={PublicWrapper}
                path="teams/add"
              >
                <NotFound
                  default
                  subject="teams"
                />

                <RouteWrapper
                  path="/"
                  Component={Teams.New}
                  fallback={<CardLoadEffectGenerator numberOfCards={3} />}
                />
              </PrivateRouteWrapper>

              <PrivateRouteWrapper
                as={ProjectsWrapper}
                path="teams"
              >
                <NotFound
                  default
                  subject="teams"
                />

                <RouteWrapper
                  path="/"
                  Component={Teams.Summary}
                  fallback={<CardLoadEffectGenerator numberOfCards={3} />}
                />

                <PrivateRouteWrapper
                  as={ProjectsWrapper}
                  path=":teamId"
                >
                  <NotFound
                    default
                    subject="teams"
                  />

                  <RouteWrapper
                    path="/edit"
                    Component={Teams.Edit}
                    fallback={<CardLoadEffectGenerator numberOfCards={3} />}
                  />

                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="members"
                  >
                    <RouteWrapper
                      path="/"
                      Component={Teams.MembersSummary}
                      fallback={<CardLoadEffectGenerator numberOfCards={3} />}
                    />

                    <RouteWrapper
                      path="/add/"
                      Component={Teams.MembersNew}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />

                    <PrivateRouteWrapper
                      as={ProjectsWrapper}
                      path=":teamMemberId"
                    >
                      <RouteWrapper
                        path="/"
                        Component={Teams.MembersDetails}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                    </PrivateRouteWrapper>

                    <RouteWrapper
                      path="/invitations/"
                      Component={Teams.MembersInvitationSummary}
                      fallback={<CardLoadEffectGenerator numberOfCards={3} />}
                    />
                  </PrivateRouteWrapper>
                </PrivateRouteWrapper>
              </PrivateRouteWrapper>

              <PrivateRouteWrapper
                as={ProjectsWrapper}
                path="roles"
              >
                <NotFound
                  default
                  subject="roles"
                />
                <RouteWrapper
                  path="/"
                  Component={Roles.Summary}
                />
                <RouteWrapper
                  path="/:roleId"
                  Component={Roles.Details}
                />
                <RouteWrapper
                  path="/add"
                  Component={Roles.New}
                />
                <RouteWrapper
                  path="/:roleId/edit"
                  Component={Roles.Edit}
                />
              </PrivateRouteWrapper>

              <PrivateRouteWrapper
                as={ProjectsWrapper}
                path="environments"
              >
                <NotFound
                  default
                  subject="environments"
                />
                <RouteWrapper
                  path="/"
                  Component={Environments.Summary}
                  fallback={<CardLoadEffectGenerator numberOfCards={3} />}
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
                    path="actions"
                    Component={Actions.Summary}
                    fallback={
                      <LoadingTable cells={loadingTableCells.actions} />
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
                  <RouteWrapper
                    path=":resourceType/:resourceId/pipelines"
                    Component={Pipelines.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/:subResourceId/pipelines"
                    Component={Pipelines.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/run-pipeline"
                    Component={Pipelines.Run}
                    fallback={
                      <Container>
                        <LoadingForm />
                      </Container>
                    }
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/:subResourceId/run-pipeline"
                    Component={Pipelines.Run}
                    fallback={
                      <Container>
                        <LoadingForm />
                      </Container>
                    }
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/pipelines/add"
                    Component={Pipelines.New}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/:subResourceId/pipelines/add"
                    Component={Pipelines.New}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/linked-resources"
                    Component={Resources.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/linked-resources/link/:resourceTypeToBeLinked"
                    Component={Forms.LinkResource}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/linked-resources/:parentResourceType/:parentResourceId/unlink"
                    Component={Forms.UnlinkResource}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path="networks/:networkId/:resourceType/:resourceId/linked-resources/:parentResourceType/:parentResourceId/unlink"
                    Component={Forms.UnlinkResource}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path="applications/:applicationId/:subResourceType/:subResourceId/linked-resources"
                    Component={Resources.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path="networks/:networkId/:subResourceType/:subResourceId/linked-resources"
                    Component={Resources.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path="networks/:networkId/:subResourceType/:subResourceId/linked-resources/link/:resourceTypeToBeLinked"
                    Component={Forms.LinkResource}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/pipelines/:pipelineId/edit"
                    Component={Pipelines.Edit}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/:subResourceId/pipelines/:pipelineId/edit"
                    Component={Pipelines.Edit}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resource/:resourceId/pipelines/:pipelineId"
                    Component={Pipelines.Details}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/actions"
                    Component={Actions.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/actions"
                    Component={Actions.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/actions/targets"
                    Component={Actions.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/pipelines/:pipelineId/actions"
                    Component={Actions.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/actions"
                    Component={Actions.Summary}
                    fallback={
                      <LoadingTable cells={loadingTableCells.actions} />
                    }
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/:subResourceId/actions"
                    Component={Actions.Summary}
                    fallback={
                      <LoadingTable cells={loadingTableCells.actions} />
                    }
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/:subResourceId/pipelines/:pipelineId"
                    Component={Pipelines.Details}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resource/:resourceId/pipelines/:pipelineId/steps"
                    Component={PipelineSteps.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/:subResourceId/pipelines/:pipelineId/steps"
                    Component={PipelineSteps.Summary}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resource/:resourceId/pipelines/:pipelineId/steps/:pipelineStepId"
                    Component={PipelineSteps.Details}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/:subResourceId/pipelines/:pipelineId/steps/:pipelineStepId"
                    Component={PipelineSteps.Details}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resource/:resourceId/pipelines/:pipelineId/steps/add"
                    Component={PipelineSteps.New}
                    fallback={<ViewDetailsLoading />}
                  />
                  <RouteWrapper
                    path=":resourceType/:resourceId/:subResourceType/:subResourceId/pipelines/:pipelineId/steps/add"
                    Component={PipelineSteps.New}
                    fallback={<ViewDetailsLoading />}
                  />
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
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="subnets"
                  >
                    <NotFound
                      default
                      subject="subnets"
                    />
                    <RouteWrapper
                      path=":subnetId"
                      Component={Subnet.RedirectToDetails}
                      fallback={<ViewDetailsLoading />}
                    />
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="networks"
                  >
                    <RouteWrapper
                      path="/"
                      Component={Networks.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.networks} />
                      }
                    />
                    <RouteWrapper
                      path=":networkId"
                      Component={Networks.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                    <RouteWrapper
                      path=":networkId/subnets"
                      Component={Subnet.Summary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.subnets} />
                      }
                    />
                    <RouteWrapper
                      path=":networkId/subnets/:subnetId"
                      Component={Subnet.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                    <RouteWrapper
                      path=":networkId/subnets/add"
                      Component={Subnet.New}
                      fallback={<ViewDetailsLoading />}
                    />
                    <RouteWrapper
                      path="add"
                      Component={Networks.New}
                      fallback={<ViewDetailsLoading />}
                    />
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="team-memberships"
                  >
                    <RouteWrapper
                      path="/"
                      Component={EnvironmentTeams.Summary}
                      fallback={
                        <LoadingTable
                          cells={loadingTableCells.environment_members}
                        />
                      }
                    />
                    <RouteWrapper
                      path="add"
                      Component={EnvironmentTeams.New}
                      fallback={
                        <LoadingTable
                          cells={loadingTableCells.environment_members}
                        />
                      }
                    />
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="network-rules"
                  >
                    <NotFound
                      default
                      subject="network rules"
                    />
                    <RouteWrapper
                      path="add"
                      Component={NetworkRules.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                    <OpenedNetworkRuleWrapper path=":networkRuleId">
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="servers"
                  >
                    <NotFound
                      default
                      subject="servers"
                    />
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
                        path="/edit"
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="daemons"
                  >
                    <NotFound
                      default
                      subject="daemon"
                    />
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="ssh-keys"
                  >
                    <NotFound
                      default
                      subject="SSH key"
                    />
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="services"
                  >
                    <NotFound
                      default
                      subject="service"
                    />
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
                        Component={NotFound}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                      <RouteWrapper
                        path="/files"
                        Component={ConfigurationFiles.Summary}
                        fallback={
                          <LoadingTable
                            cells={loadingTableCells.config_files}
                          />
                        }
                      />
                      <RouteWrapper
                        path="/files/add"
                        Component={ConfigurationFiles.New}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                      <RouteWrapper
                        path="/files/:configFileId"
                        Component={ConfigurationFiles.Details}
                        fallback={<ViewDetailsLoading />}
                      />
                      <RouteWrapper
                        path="/files/:configFileId/edit"
                        Component={ConfigurationFiles.Edit}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                      <RouteWrapper
                        path="/variables"
                        Component={Variables.Summary}
                        fallback={
                          <LoadingTable cells={loadingTableCells.variables} />
                        }
                      />
                      <RouteWrapper
                        path="/variables/add"
                        Component={Variables.New}
                        fallback={
                          <Container>
                            <LoadingForm />
                          </Container>
                        }
                      />
                      <RouteWrapper
                        path="/variables/:variableId"
                        Component={Variables.Details}
                        fallback={<ViewDetailsLoading />}
                      />
                      <RouteWrapper
                        path="/variables/:variableId/edit"
                        Component={Variables.Edit}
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="cronjobs"
                  >
                    <NotFound
                      default
                      subject="cronjob"
                    />
                    <RouteWrapper
                      path="add"
                      Component={CronJobs.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                    <OpenedCronJobWrapper path=":cronJobId">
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
                  </PrivateRouteWrapper>
                  <PrivateRouteWrapper
                    as={ProjectsWrapper}
                    path="ssl-certificates"
                  >
                    <NotFound
                      default
                      subject="ssl-certificates"
                    />
                    <RouteWrapper
                      path=":sslCertificateId"
                      Component={SSL.RedirectToDetails}
                      fallback={<ViewDetailsLoading />}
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
                      <OpenedApplicationWrapper path="ssl-certificates">
                        <RouteWrapper
                          path="/add"
                          Component={SSL.New}
                          fallback={
                            <Container>
                              <LoadingForm />
                            </Container>
                          }
                        />

                        <RouteWrapper
                          path=":sslCertificateId"
                          Component={SSL.Details}
                          fallback={<ViewDetailsLoading />}
                        />
                      </OpenedApplicationWrapper>

                      <OpenedApplicationWrapper path="files">
                        <RouteWrapper
                          path="/"
                          Component={ConfigurationFiles.Summary}
                          fallback={
                            <LoadingTable
                              cells={loadingTableCells.config_files}
                            />
                          }
                        />
                        <RouteWrapper
                          path="add"
                          Component={ConfigurationFiles.New}
                          fallback={
                            <Container>
                              <LoadingForm />
                            </Container>
                          }
                        />
                        <RouteWrapper
                          path=":configFileId"
                          Component={ConfigurationFiles.Details}
                          fallback={<ViewDetailsLoading />}
                        />
                        <RouteWrapper
                          path=":configFileId/edit"
                          Component={ConfigurationFiles.Edit}
                          fallback={
                            <Container>
                              <LoadingForm />
                            </Container>
                          }
                        />
                      </OpenedApplicationWrapper>

                      <OpenedApplicationWrapper path="variables">
                        <RouteWrapper
                          path="/"
                          Component={Variables.Summary}
                          fallback={
                            <LoadingTable cells={loadingTableCells.variables} />
                          }
                        />
                        <RouteWrapper
                          path="add"
                          Component={Variables.New}
                          fallback={
                            <Container>
                              <LoadingForm />
                            </Container>
                          }
                        />
                        <RouteWrapper
                          path=":variableId"
                          Component={Variables.Details}
                          fallback={<ViewDetailsLoading />}
                        />
                        <RouteWrapper
                          path=":variableId/edit"
                          Component={Variables.Edit}
                          fallback={
                            <Container>
                              <LoadingForm />
                            </Container>
                          }
                        />
                      </OpenedApplicationWrapper>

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
