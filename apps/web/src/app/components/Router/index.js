import { useAuth } from 'app/redux/auth'

import React, { useMemo } from 'react'
import { BrowserRouter, Redirect, Switch, Route } from 'react-router-dom'

import Loader from 'app/components/core/Loader'

import Login from 'app/pages/Login'
import Signup from 'app/pages/Signup'
import Onboarding from 'app/pages/Onboarding'
import ProjectsPage from 'app/pages/Projects'
import NewProject from 'app/pages/NewProject'
import AddServer from 'app/pages/NewServer'
import ProjectSummaryPage from 'app/pages/ProjectSummary'
import SSHKeys from 'app/pages/SSHKeys'

import ServerSummary from 'app/pages/ServerSummary'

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
        <ProtectedRoute path='/new-project-onboarding' component={NewProject} />

        <ProtectedRoute path='/project' component={ProjectSummaryPage} />
        <ProtectedRoute path='/projects' component={ProjectsPage} />
        <ProtectedRoute path='/servers' component={ServerSummary} />
        <ProtectedRoute path='/new-project' component={NewProject} />
        <ProtectedRoute path='/new-server' component={AddServer} />
        <ProtectedRoute path='/ssh-keys' component={SSHKeys} />

        <Route component={Page404} />
      </Switch>
    </BrowserRouter>
  )
}

export default Router
