import { Suspense, useEffect } from 'react'
import { ErrorBoundary } from 'react-error-boundary'

import {
  Router as ReachRouter,
  Redirect,
  useParams
} from '@reach/router'
import PropTypes from 'prop-types'
import { useAuth } from 'src/services/clerk/auth'
import { SWRConfig } from 'swr'

import { LoadStarship } from '@devopness/ui-react'
import Container from 'src/components/Forms/Container'
import LoadingForm from 'src/components/Forms/Loading'
import { HelpCenter } from 'src/components/HelpCenter'
import LoadingTable from 'src/components/Table/Loading'
import { ViewDetailsLoading } from 'src/components/ViewDetails/Loading'
import loadingTableCells from 'src/constants/loadingTableCells'
import { paths } from 'src/constants/routes'
import { useRoutes } from 'src/context/routes.context'
import { Analytics } from 'src/helpers/Analytics'
import { setCookie } from 'src/helpers/cookie'
import { CardLoadEffectGenerator } from 'src/helpers/loadEffectGenerator'
import { buildPageTitleFromUrl, setPageTitle } from 'src/helpers/pageTitle'
import Account from 'src/pages/Account'
import Actions from 'src/pages/Actions'
import Applications from 'src/pages/Applications'
import Deployments from 'src/pages/Applications/Deployments'
import ConfigurationFiles from 'src/pages/ConfigurationFiles'
import Credentials from 'src/pages/Credentials'
import CronJobs from 'src/pages/CronJobs'
import Daemons from 'src/pages/Daemons'
import Environments from 'src/pages/Environments'
import EnvironmentTeams from 'src/pages/Environments/Teams'
import NetworkRules from 'src/pages/NetworkRules'
import { Networks } from 'src/pages/Networks'
import OAuth from 'src/pages/OAuth'
import Pipelines from 'src/pages/Pipelines'
import PipelineSteps from 'src/pages/Pipelines/Steps'
import BillingAndPlans from 'src/pages/Profile/BillingAndPlans'
import { BillingPlans } from 'src/pages/Profile/BillingAndPlans/Plans'
import SourceProviders from 'src/pages/Profile/SourceProviders'
import { ProfileTokens } from 'src/pages/Profile/Tokens'
import Projects from 'src/pages/Projects'
import { ProjectTokens } from 'src/pages/Projects/Tokens'
import Resources from 'src/pages/Resources'
import Roles from 'src/pages/Roles'
import Servers from 'src/pages/Servers'
import Services from 'src/pages/Services'
import SSHKeys from 'src/pages/SSHKeys'
import SslCertificates from 'src/pages/SslCertificates'
import { Subnet } from 'src/pages/Subnets'
import Teams from 'src/pages/Teams'
import { TeamEnvironments } from 'src/pages/Teams/Environments'
import { PublicInvitation } from 'src/pages/Teams/Members/PublicInvitation'
import Variables from 'src/pages/Variables'
import VirtualHost from 'src/pages/VirtualHost'
import { BannerErrorBoundary } from 'src/router/templates/BannerErrorBoundary'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import PrivatePage from 'src/router/templates/PrivatePage'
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
  const { isLogged, isLoaded } = useAuth()
  const values = useGlobalConfig()

  const isPrivateRoute =
    new RegExp(
      `^/(${PUBLIC_ROUTES.map(({ path }) => path).join('|')})/?$`
    ).test(location.pathname) === false

  trackPageView(location.pathname)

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

  if (isLogged) {
    /**
     * By default after logging into the web app, users are redirected to the home page (`/`)
     * The exception is when user try to access a private route, is redirected to the login
     * page and after login, is redirected back to the desired private route. This specific
     * case is not handled here, but handled by `ClerkSignIn` >  `fallback` URL
     */
    const redirectTo = `/projects`

    return (
      <Redirect
        noThrow
        to={redirectTo}
      />
    )
  }

  return (
    <Suspense fallback={fallbackComponent}>
      <ErrorBoundary fallback={<BannerErrorBoundary />}>
        <Component {...props} />
      </ErrorBoundary>
    </Suspense>
  )
}

PublicRouteWrapper.propTypes = RouteWrapperProps

function RouteWrapper({ Component, fallback, ...props }) {
  const params = useParams()
  const {
    routes: { params: paramsContext },
    setPath,
  } = useRoutes()
  // TODO: this is a workaround for an issue with @reach-router
  // It was supposed to use the useParams hook, but it returns null
  // on PrivatePage component, it's recommended to migrate to
  // react router v6
  // Defer updating the context until after render to avoid setState during render
  useEffect(() => {
    if (JSON.stringify(paramsContext) !== JSON.stringify(params)) {
      setPath(params)
    }
  }, [paramsContext, params, setPath])

  const fallbackComponent = fallback || <LoadStarship />
  return (
    <Suspense fallback={fallbackComponent}>
      <Component {...props} />
    </Suspense>
  )
}

function PrivateRouteWrapper({ as: Component, fallback, ...props }) {
  const fallbackComponent = fallback || <LoadStarship />
  const { isLogged, isLoaded } = useAuth()
  const currentPath = location.pathname + location.search

  /**
   * We only update currentPath if the route being visited is not the
   * default landing page for logged in users.
   *
   * Reason:
   * Currently the web app usually redirects user from the last visited
   * route to `@{url_slug}/projects` and only after that the user is logged out.
   *
   * To prevent replace the `redirect_path` cookie that keeps the
   * path of the actual last page visited by users before log out, we
   * ignore the default route here.
   */
  const isDefaultRoute =
    currentPath === '/projects' ||
    currentPath === '/projects/' ||
    /^\/@[^/]+\/projects\/?$/.test(currentPath)

  /**
   * Prevents sensitive data (e.g. session token in `__clerk_handshake`)
   * from being exposed in the `redirect_path` cookie
   */
  const containsClerkHandshake = currentPath.includes('__clerk_handshake')

  if (!isDefaultRoute && !containsClerkHandshake) {
    setCookie('redirect_path', currentPath, 1)
  }

  if (!isLoaded) {
    return fallbackComponent
  }

  if (!isLogged) {
    return (
      <Redirect
        noThrow
        to="/signin"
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
            path="oauth"
          >
            <RouteWrapper
              path="authorize"
              Component={OAuth.Authorize}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />
          </PrivateRouteWrapper>

          <PrivateRouteWrapper
            as={PublicWrapper}
            path="team-invitations"
          >
            <RouteWrapper
              path=":invitationId/accept"
              Component={PublicInvitation.Accept}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />
          </PrivateRouteWrapper>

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

            <RouteWrapper
              path="billing/plans"
              Component={BillingPlans.Summary}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />

            <RouteWrapper
              path="personal-access-tokens"
              Component={ProfileTokens.Summary}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />

            <RouteWrapper
              path="personal-access-tokens/add"
              Component={ProfileTokens.New}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />

            <RouteWrapper
              path="personal-access-tokens/:personalAccessTokenId"
              Component={ProfileTokens.Details}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />

            <RouteWrapper
              path="personal-access-tokens/:personalAccessTokenId/revoke"
              Component={ProfileTokens.Revoke}
              fallback={
                <Container>
                  <LoadingForm />
                </Container>
              }
            />

            {paths.profile.resources.summary.map((path) => (
              <RouteWrapper
                key={path}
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
                path="add"
                Component={SourceProviders.New}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />
            </PrivateRouteWrapper>
          </PrivateRouteWrapper>

          {/**
           * This Resource Summary route is defined with an absolute path (`/projects`)
           * instead of a dynamic segment (e.g. `:resourceType`) to prevent conflicts
           * between the two sets of project routes, those that include an owner slug
           * (`/@ownerSlug/projects`) and those that don’t (`/projects`).
           *
           * Using a generic parameter caused the router to incorrectly match routes
           * like `/profile` or match only one of the routes, resulting in rendering conflicts.
           * By explicitly defining `resourceType="projects"`, we ensure the correct
           * component is rendered in both slugged and non-slugged routes.
           */}
          <PrivateRouteWrapper
            as={PublicWrapper}
            path="projects"
          >
            <RouteWrapper
              Component={(props) => (
                <Resources.Summary
                  {...props}
                  resourceType="projects"
                />
              )}
              fallback={<ViewDetailsLoading />}
              path="/"
            />
          </PrivateRouteWrapper>

          <PrivateRouteWrapper
            as={PublicWrapper}
            path="/actions"
          >
            <NotFound default />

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
            <NotFound default />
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
            as={PublicWrapper}
            path="/projects/:projectId"
          >
            <>
              <NotFound default />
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
                path="api-tokens"
                Component={ProjectTokens.Summary}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />

              <RouteWrapper
                path="api-tokens/add"
                Component={ProjectTokens.New}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />

              <RouteWrapper
                path="api-tokens/:tokenId"
                Component={ProjectTokens.Details}
                fallback={<ViewDetailsLoading />}
              />

              <RouteWrapper
                path="api-tokens/:tokenId/revoke"
                Component={ProjectTokens.Revoke}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />

              <RouteWrapper
                path="/:collection/:collectionId/remove"
                Component={Resources.Remove}
              />
              <RouteWrapper
                path="/:collection/:collectionId/:resourceType/:resourceId/remove"
                Component={Resources.Remove}
              />
              <RouteWrapper
                path="/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/remove"
                Component={Resources.Remove}
              />
              <RouteWrapper
                path="/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/:childSubResourceType/:childSubResourceId/remove"
                Component={Resources.Remove}
                fallback={
                  <Container>
                    <LoadingForm />
                  </Container>
                }
              />
              <RouteWrapper
                path="/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/:childSubResourceType/:childSubResourceId/:subChildSubResourceType/:subChildSubResourceId/remove"
                Component={Resources.Remove}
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
                as={PublicWrapper}
                path="teams/:teamId"
              >
                <NotFound default />

                <RouteWrapper
                  path="/"
                  Component={Teams.Details}
                  fallback={<ViewDetailsLoading />}
                />

                <RouteWrapper
                  path="/environments/link"
                  Component={TeamEnvironments.Link}
                  fallback={<ViewDetailsLoading />}
                />

                <RouteWrapper
                  path="/environments/:environmentId/unlink"
                  Component={TeamEnvironments.Unlink}
                  fallback={<ViewDetailsLoading />}
                />

                <RouteWrapper
                  path="edit"
                  Component={Teams.Edit}
                  fallback={<ViewDetailsLoading />}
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
                path=":resourceType"
                Component={Resources.Summary}
                fallback={<ViewDetailsLoading />}
              />
              <RouteWrapper
                path={paths.environments.summary.archived}
                Component={Resources.Summary}
                fallback={<ViewDetailsLoading />}
              />

              <PrivateRouteWrapper
                as={PublicWrapper}
                path="environments"
              >
                <NotFound default />
                <RouteWrapper
                  path="add"
                  Component={Environments.New}
                  fallback={
                    <Container>
                      <LoadingForm />
                    </Container>
                  }
                />

                <PrivateRouteWrapper
                  as={PublicWrapper}
                  path=":environmentId"
                >
                  <NotFound default />
                  <RouteWrapper
                    path="/"
                    Component={Environments.Modules}
                    fallback={<CardLoadEffectGenerator numberOfCards={11} />}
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
                  {/* Environment Resource Add/Edit routes */}
                  {[
                    {
                      path: paths.environments.subnets.add,
                      Component: Subnet.New,
                    },
                    {
                      path: paths.environments.networks.add,
                      Component: Networks.New,
                    },
                    {
                      path: paths.environments.networks.edit,
                      Component: Networks.Edit,
                    },
                    {
                      path: 'teams/link',
                      Component: EnvironmentTeams.New,
                    },
                    {
                      path: 'teams/:teamId/unlink',
                      Component: EnvironmentTeams.Unlink,
                    },
                    {
                      path: 'network-rules/add',
                      Component: NetworkRules.New,
                    },
                    {
                      path: 'network-rules/:networkRuleId/edit',
                      Component: NetworkRules.Edit,
                    },
                    { path: 'servers/add', Component: Servers.New },
                    {
                      path: 'servers/:serverId/connect',
                      Component: Servers.Connect,
                    },
                    {
                      path: 'servers/:serverId/edit',
                      Component: Servers.Edit,
                    },
                    { path: 'daemons/add', Component: Daemons.New },
                    {
                      path: 'daemons/:daemonId/edit',
                      Component: Daemons.Edit,
                    },
                    { path: 'ssh-keys/add', Component: SSHKeys.New },
                    {
                      path: 'ssh-keys/:sshKeyId/edit',
                      Component: SSHKeys.Edit,
                    },
                    { path: 'services/add', Component: Services.New },
                    { path: 'cronjobs/add', Component: CronJobs.New },
                    {
                      path: 'cronjobs/:cronJobId/edit',
                      Component: CronJobs.Edit,
                    },
                    { path: 'applications/add', Component: Applications.New },
                    {
                      path: 'applications/:applicationId/edit',
                      Component: Applications.Edit,
                    },
                    {
                      path: paths.environments.virtual_hosts.add,
                      Component: VirtualHost.New,
                    },
                    {
                      path: paths.environments.virtual_hosts.edit,
                      Component: VirtualHost.Edit,
                    },
                    {
                      path: 'ssl-certificates/add',
                      Component: SslCertificates.New,
                    },
                    {
                      path: paths.environments.credentials.add,
                      Component: Credentials.New,
                    },
                    {
                      path: paths.environments.credentials.edit,
                      Component: Credentials.Edit,
                    },
                  ].map((props) => (
                    <RouteWrapper
                      key={props.path}
                      {...props}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                  ))}
                  {/** Application Deployments */}
                  <RouteWrapper
                    path={paths.environments.applications.deployments}
                    Component={Deployments.Summary}
                    fallback={
                      <LoadingTable
                        cells={loadingTableCells.application_deployments}
                      />
                    }
                  />
                  {/** Actions */}
                  {paths.environments.actions.summary.map((path) => (
                    <RouteWrapper
                      key={path}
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
                      key={path}
                      path={path}
                      Component={Resources.Details}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {paths.environments.resources.summary.map((path) => (
                    <RouteWrapper
                      key={path}
                      path={path}
                      Component={Resources.Summary}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {paths.environments.resources.link.map((path) => (
                    <RouteWrapper
                      key={path}
                      path={path}
                      Component={Resources.Link}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {paths.environments.resources.unlink.map((path) => (
                    <RouteWrapper
                      key={path}
                      path={path}
                      Component={Resources.Unlink}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {/* Pipelines */}
                  {paths.environments.pipelines.run.map((path) => (
                    <RouteWrapper
                      key={path}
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
                      key={path}
                      path={path}
                      Component={Pipelines.New}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {paths.environments.pipelines.edit.map((path) => (
                    <RouteWrapper
                      key={path}
                      path={path}
                      Component={Pipelines.Edit}
                      fallback={<ViewDetailsLoading />}
                    />
                  ))}
                  {/* Pipeline Steps */}
                  {paths.environments.pipelines.steps.new.map((path) => (
                    <RouteWrapper
                      key={path}
                      path={path}
                      Component={PipelineSteps.New}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                  ))}
                  {paths.environments.pipelines.steps.edit.map((path) => (
                    <RouteWrapper
                      key={path}
                      path={path}
                      Component={PipelineSteps.Edit}
                      fallback={
                        <Container>
                          <LoadingForm />
                        </Container>
                      }
                    />
                  ))}
                </PrivateRouteWrapper>
              </PrivateRouteWrapper>
            </>
          </PrivateRouteWrapper>

          {/**
           * This Resource Summary route is defined with an absolute path (`/projects`)
           * instead of a dynamic segment (e.g. `:resourceType`) to prevent conflicts
           * between the two sets of project routes, those that include an owner slug
           * (`/@ownerSlug/projects`) and those that don’t (`/projects`).
           *
           * Using a generic parameter caused the router to incorrectly match routes
           * like `/profile` or match only one of the routes, resulting in rendering conflicts.
           * By explicitly defining `resourceType="projects"`, we ensure the correct
           * component is rendered in both slugged and non-slugged routes.
           */}
          <PrivateRouteWrapper
            as={PublicWrapper}
            path=":ownerSlug"
          >
            <PrivateRouteWrapper
              as={PublicWrapper}
              path="/projects"
            >
              <RouteWrapper
                Component={(props) => (
                  <Resources.Summary
                    {...props}
                    resourceType="projects"
                  />
                )}
                fallback={<ViewDetailsLoading />}
                path="/"
              />
            </PrivateRouteWrapper>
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
