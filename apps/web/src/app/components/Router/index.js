import { useAuth } from 'app/redux/auth'

import React, { useMemo } from 'react'

import { Router as ReachRouter, navigate } from '@reach/router'

import Login from 'app/pages/Login'
import Signup from 'app/pages/Signup'
import AddServer from 'app/pages/NewServer'
import Processes from 'app/pages/Processes'
import NewProcess from 'app/pages/NewProcess'
import NewProject from 'app/pages/NewProject'
import Onboarding from 'app/pages/Onboarding'
import ProjectsPage from 'app/pages/Projects'
import Applications from 'app/pages/Applications'
import Tasks from 'app/pages/Tasks'
import NewTask from 'app/pages/NewTask'
import SSHKeySummary from 'app/pages/SSHKeySummary'
import NewSSHKey from 'app/pages/NewSSHKey'
import NewApp from 'app/pages/NewApp'
import Profile from 'app/pages/Profile'
import AppDeployments from 'app/pages/AppDeployments'
import DeploymentLogs from 'app/pages/DeploymentLogs'
import Networks from 'app/pages/NetworkRules'
import NewNetwork from 'app/pages/NewNetwork'
import EditApp from 'app/pages/EditApp'
import EditDeployment from 'app/pages/EditDeployment'

import BaseWrapper from './wrappers/Base'
import ProjectsWrapper from './wrappers/ProjectsWrapper'
import ApplicationWrapper from './wrappers/ApplicationWrapper'
import DeploymentWrapper from './wrappers/DeploymentWrapper'

import ServerSummary from 'app/pages/ServerSummary'
import ProjectSummaryPage from 'app/pages/ProjectSummary'

import Loader from 'app/components/core/Loader'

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
        <Profile path='profile' />

        <BaseWrapper path='projects'>
          <ProjectsPage path='/' />
          <BaseWrapper path=':projectId'>

            <ProjectsWrapper path='/' components={ProjectSummaryPage} />

            <ProjectsWrapper path='servers' components={ServerSummary} />
            <ProjectsWrapper path='servers/new' components={AddServer} />

            <ProjectsWrapper path='tasks' components={Tasks} />
            <ProjectsWrapper path='tasks/new' components={NewTask} />

            <ProjectsWrapper path='processes' components={Processes} />
            <ProjectsWrapper path='processes/new' components={NewProcess} />

            <ProjectsWrapper path='network' components={Networks} />
            <ProjectsWrapper path='network/new' components={NewNetwork} />

            <ProjectsWrapper path='applications' components={Applications} />
            <ProjectsWrapper path='applications/new' components={NewApp} />
            <ApplicationWrapper path='applications/:applicationId' components={AppDeployments} />
            <DeploymentWrapper path='applications/:applicationId/deployments/:deployId' components={DeploymentLogs} />
            <ApplicationWrapper path='applications/:applicationId/edit' components={EditApp} />
            <ApplicationWrapper path='applications/:applicationId/deploy-settings' components={EditDeployment} />

            <ProjectsWrapper path='ssh-keys' components={SSHKeySummary} />
            <ProjectsWrapper path='ssh-keys/new' components={NewSSHKey} />

          </BaseWrapper>
        </BaseWrapper>

        <NewProject path='new-project' />

        <Page404 default />
      </PrivatePage>

    </ReachRouter>
  )
}

export default Router
