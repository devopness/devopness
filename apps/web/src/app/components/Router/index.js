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
import Tasks from 'app/pages/Tasks'
import NewTask from 'app/pages/NewTask'

import BaseWrapper from './wrappers/Base'
import ProjectsWrapper from './wrappers/ProjectsWrapper'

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

        <BaseWrapper path='projects'>
          <ProjectsPage path='/' />
          <BaseWrapper path=':projectId'>

            <ProjectsWrapper path='/' components={ProjectSummaryPage} />

            <ProjectsWrapper path='servers' components={ServerSummary} />

            <ProjectsWrapper path='servers' components={ProjectSummaryPage}>
              <ProjectsWrapper path='new' components={AddServer} />
            </ProjectsWrapper>

            <ProjectsWrapper path='tasks' components={Tasks}>
              <ProjectsWrapper path='new' components={NewTask} />
            </ProjectsWrapper>

            <ProjectsWrapper path='applications' components={Applications} />
            <ProjectsWrapper path='tasks' components={Tasks} />

          </BaseWrapper>
        </BaseWrapper>

        <NewProject path='new-project' />
        <SSHKeys path='ssh-keys' />

        <Page404 default />
      </PrivatePage>

    </ReachRouter>
  )
}

export default Router
