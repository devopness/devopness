import { useAuth } from 'app/redux/auth'

import React, { useMemo, Suspense } from 'react'
import { Router as ReachRouter, navigate } from '@reach/router'

// INFO Route Wrappers
import BaseWrapper from './wrappers/Base'
import ProjectsWrapper from './wrappers/ProjectsWrapper'
import ApplicationWrapper from './wrappers/ApplicationWrapper'
import DeploymentWrapper from './wrappers/DeploymentWrapper'

// INFO Routes

import Login from 'app/pages/Login'
import Signup from 'app/pages/Signup'
import Onboarding from 'app/pages/Onboarding'
import Loader from 'app/components/core/Loader'

import Profile from 'app/pages/Profile'
import Applications from 'app/pages/Applications'
import AppDeployments from 'app/pages/Applications/Deployments'
import Servers from 'app/pages/Servers'
import Projects from 'app/pages/Projects'
import Processes from 'app/pages/Processes'
import Tasks from 'app/pages/Tasks'
import SSHKey from 'app/pages/SSHKey'
import Networks from 'app/pages/Network'

// INFO Template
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
    navigate('/projects')
  }

  if (!isLogged && !publicRoutes.includes(location.pathname)) {
    navigate('/login')
  }

  return (

    <Suspense fallback={<Loader />}>
      <ReachRouter>

        <Login path='/login' />
        <Signup path='/signup' />

        <PrivatePage path='/' >
          <Onboarding path='onboarding' whiteBg />
          <Projects.New path='new-project-onboarding' />
          <Profile path='profile' />

          <BaseWrapper path='projects'>
            <Projects.Summary path='/' />
            <BaseWrapper path=':projectId'>

              <ProjectsWrapper path='/' components={Projects.Details} />

              <ProjectsWrapper path='servers' components={Servers.Summary} />
              <ProjectsWrapper path='servers/new' components={Servers.New} />

              <ProjectsWrapper path='tasks' components={Tasks.Summary} />
              <ProjectsWrapper path='tasks/new' components={Tasks.New} />

              <ProjectsWrapper path='processes' components={Processes.Summary} />
              <ProjectsWrapper path='processes/new' components={Processes.New} />

              <ProjectsWrapper path='network' components={Networks.Summary} />
              <ProjectsWrapper path='network/new' components={Networks.New} />

              <ProjectsWrapper path='applications' components={Applications.Summary} />
              <ProjectsWrapper path='applications/new' components={Applications.New} />
              <ApplicationWrapper path='applications/:applicationId/edit' components={Applications.Edit} />

              <ApplicationWrapper path='applications/:applicationId' components={AppDeployments.Summary} />
              <DeploymentWrapper path='applications/:applicationId/deployments/:deployId' components={AppDeployments.Details} />
              <ApplicationWrapper path='applications/:applicationId/deploy-settings' components={AppDeployments.Edit} />

              <ProjectsWrapper path='ssh-keys' components={SSHKey.Summary} />
              <ProjectsWrapper path='ssh-keys/new' components={SSHKey.New} />

            </BaseWrapper>
          </BaseWrapper>

          <Projects.New path='new-project' />

          <Page404 default />
        </PrivatePage>

      </ReachRouter>
    </Suspense>
  )
}

export default Router
