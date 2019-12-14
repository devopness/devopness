import { useAuth } from 'app/redux/auth'

import React, { useMemo } from 'react'
import { BrowserRouter, Redirect, Switch, Route } from 'react-router-dom'

import Loader from 'app/components/core/Loader'
import Login from 'app/pages/Login'
import Signup from 'app/pages/Signup'
import Dashboard from 'app/pages/Dashboard'
import Onboarding from 'app/pages/Onboarding'
import ProjectSelect from 'app/pages/ProjectSelect'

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
        <ProtectedRoute path='/dashboard' component={Dashboard} />
        <ProtectedRoute path='/onboarding' component={Onboarding} whiteBg />
        <ProtectedRoute path='/projects' component={ProjectSelect} />

        <Route component={Page404} />
      </Switch>
    </BrowserRouter>
  )
}

export default Router
