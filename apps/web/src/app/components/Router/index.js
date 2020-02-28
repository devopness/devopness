import { useAuth } from 'app/redux/auth'

import React, { useMemo } from 'react'

import { Router as ReachRouter, navigate } from '@reach/router'
import Loader from 'app/components/core/Loader'

import Login from 'app/pages/Login'
import Signup from 'app/pages/Signup'
import Onboarding from 'app/pages/Onboarding'
import ProjectsPage from 'app/pages/Projects'
import NewProject from 'app/pages/NewProject'
import AddServer from 'app/pages/NewServer'
import ProjectSummaryPage from 'app/pages/ProjectSummary'
import SSHKeys from 'app/pages/SSHKeys'
import Applications from 'app/pages/Applications'

import WrapRoute from './WrapRoute'

import ServerSummary from 'app/pages/ServerSummary'

import PrivatePage from './templates/PrivatePage'

const Page404 = () => <div>404</div>

const Router = () => {
  const { validateAuthKey, loading, isLogged } = useAuth()
  useMemo(() => { validateAuthKey() }, [])
  const publicRoutes = [
    '/login',
    '/signup',
  ]

  if (location.pathname === '/') navigate('/login')
  if (loading.authKey) return <Loader />
  if (isLogged && publicRoutes.includes(location.pathname)) {
    navigate('/projects', { state: {} })
  }

  return (
    <ReachRouter>
      <Login path='/login' />
      <Signup path='/signup' />

      <PrivatePage path='/' >
        <Onboarding path='onboarding' whiteBg />
        <NewProject path='new-project-onboarding' />

        <WrapRoute path='projects'>
          <ProjectsPage path='/' />
          <WrapRoute path=':projectId'>
            <ProjectSummaryPage path='/' />

            <WrapRoute path='servers'>

              <ServerSummary path='/' />
              <AddServer path='new' />

            </WrapRoute>
            <Applications path='applications' />
          </WrapRoute>
        </WrapRoute>

        <NewProject path='new-project' />
        <SSHKeys path='ssh-keys' />

        <Page404 default />
      </PrivatePage>

    </ReachRouter>
  )
}

export default Router
