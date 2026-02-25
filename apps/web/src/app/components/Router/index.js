import { lazy, Suspense, useEffect } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import { Router as ReachRouter, Redirect, useParams } from '@reach/router'
import PropTypes from 'prop-types'
import { ErrorBoundary } from 'react-error-boundary'
import Container from 'src/components/Forms/Container'
import LoadingForm from 'src/components/Forms/Loading'
import { HelpCenter } from 'src/components/HelpCenter'
import LoadingTable from 'src/components/Table/Loading'
import { ViewDetailsLoading } from 'src/components/ViewDetails/Loading'
import loadingTableCells from 'src/constants/loadingTableCells'
import { paths } from 'src/constants/routes'
import { useRoutes } from 'src/context/routes.context'
import { Analytics } from 'src/helpers/Analytics'
import { buildPageTitleFromUrl, setPageTitle } from 'src/helpers/pageTitle'
import { setRedirectPathCookie } from 'src/helpers/redirectPath'
import Account from 'src/pages/Account'
import SourceProviders from 'src/pages/Profile/SourceProviders'
import Resources from 'src/pages/Resources'
import { BannerErrorBoundary } from 'src/router/templates/BannerErrorBoundary'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import PrivatePage from 'src/router/templates/PrivatePage'
import PublicWrapper from 'src/router/wrappers/PublicWrapper'
import { useAuth } from 'src/services/clerk/auth'
import useGlobalConfig from 'src/services/useGlobalConfiguration'
import { SWRConfig } from 'swr'

const ActionsSummary = lazy(() =>
  import('src/components/ResourceSummary/Actions').then((module) => ({
    default: module.ActionsSummary,
  }))
)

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
        <PrivatePage useLegacyNavigation={true}>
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
  }, [
    paramsContext,
    params,
    setPath,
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
  const { isLogged, isLoaded } = useAuth()
  const currentPath = location.pathname + location.search

  setRedirectPathCookie(currentPath)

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
            path="profile"
          >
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

          <PrivateRouteWrapper
            as={PublicWrapper}
            path="/projects/:projectId"
          >
            <>
              <NotFound default />

              <PrivateRouteWrapper
                as={PublicWrapper}
                path="environments"
              >
                <NotFound default />

                <PrivateRouteWrapper
                  as={PublicWrapper}
                  path=":environmentId"
                >
                  <NotFound default />

                  {/** Actions */}
                  {paths.environments.actions.summary.map((path) => (
                    <RouteWrapper
                      key={path}
                      path={path}
                      Component={ActionsSummary}
                      fallback={
                        <LoadingTable cells={loadingTableCells.actions} />
                      }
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
                </PrivateRouteWrapper>
              </PrivateRouteWrapper>
            </>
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
