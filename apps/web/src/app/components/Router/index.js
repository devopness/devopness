import { useAuth } from 'app/redux/auth'

import React, { useMemo } from 'react'
import { BrowserRouter, Redirect, Switch, Route } from 'react-router-dom'

import Loader from 'app/components/core/Loader'

import Login from 'app/pages/Login'
import Signup from 'app/pages/Signup'
import Onboarding from 'app/pages/Onboarding'
import ProjectsPage from 'app/pages/Projects'
import ProjectSummaryPage from 'app/pages/ProjectSummary'

// TODO: Mock to remove after demosntration
import ProjectsPageMockTwo from 'app/pages/Projects/mock2Rows'
import ProjectsPageMockThree from 'app/pages/Projects/mock3Rows'

import ProtectedRoute from './ProtectedRoute'
import PublicRoute from './PublicRoute'

const Root = () => <Redirect to='/login' />

const Page404 = () => <div>404</div>

const Router = () => {
  const { validateAuthKey, loading } = useAuth()

  useMemo(() => { validateAuthKey() }, [])
  if (loading.authKey) {
    return <Loader />
  }

  return (
    <BrowserRouter>
      <Switch>
        <PublicRoute exact path='/' component={Root} />
        <PublicRoute path='/login' component={Login} />
        <PublicRoute path='/signup' component={Signup} />
        <ProtectedRoute path='/onboarding' component={Onboarding} whiteBg />
        <ProtectedRoute path='/projects' component={ProjectsPage} />

        {/* TODO: Mock to remove after demosntration */}
        <ProtectedRoute path='/projects-mock-2' component={ProjectsPageMockTwo} />
        <ProtectedRoute path='/projects-mock-3' component={ProjectsPageMockThree} />
        <ProtectedRoute path='/project-summary-mock' component={ProjectSummaryPage} />

        <Route component={Page404} />
      </Switch>
    </BrowserRouter>
  )
}

export default Router
