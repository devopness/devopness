import React, { useMemo, Suspense } from 'react'
import { Router as ReachRouter, navigate } from '@reach/router'

import { useAuth } from 'app/redux/auth'

import Loader from 'app/components/core/Loader'
import ErrorBoundary from 'app/components/core/ErrorBoundary'
import { useNotifications } from 'app/hooks/notification'

// INFO Route Wrappers
import BaseWrapper from './wrappers/Base'
import ProjectsWrapper from './wrappers/ProjectsWrapper'
import ApplicationWrapper from './wrappers/ApplicationWrapper'
import DeploymentWrapper from './wrappers/DeploymentWrapper'
import RouterWrapper from './wrappers/RouterWrapper'

// INFO Routes
import Onboarding from 'app/pages/Onboarding'
import ApplicationsOldRemove from 'app/pages/Applications'
import AppDeployments from 'app/pages/Applications/Deployments'
import Projects from 'app/pages/Projects'
import Page404 from 'app/pages/404'
import Servers from '../../../pages/Servers'
import Environments from '../../../pages/Environments'
import LinkServers from '../../../pages/LinkServers'
import ProjectsPage from '../../../pages/Projects'

import Login from '../../../pages/Account/Login'
import SignUp from '../../../pages/Account/SignUp'

import CronJobs from '../../../pages/CronJobs'
import SSHKeys from '../../../pages/SSHKeys'
import Daemons from '../../../pages/Daemons'
import NetworkRules from '../../../pages/NetworkRules'
import SourceProviders from '../../../pages/Profile/SourceProviders'
import Applications from '../../../pages/Applications'
import Deployments from '../../../pages/Applications/Deployments'
import Variables from '../../../pages/Applications/Variables'
import SSL from '../../../pages/Applications/SSL'
import Pipeline from '../../../pages/Applications/Pipeline'

// INFO Template
import PrivatePage from './templates/PrivatePage'

const Router = () => {
  const { validateAuthKey, loading, isLogged } = useAuth()
  const { notifyWarning } = useNotifications()

  useMemo(() => { validateAuthKey() }, [])

  useMemo(() => {
    if (location.href[location.href.length - 1] !== '/') {
      location.replace(`${location.href}/`)
    }
  }, [location.href])

  const publicRoutes = [
    '/login/',
    '/signup/',
  ]

  const handleError = () => {
    notifyWarning('Oops... Something went wrong')
    navigate('/404/')
  }

  if (location.pathname === '/') navigate('/login/')
  if (loading.authKey) return <Loader />
  if (isLogged && publicRoutes.includes(location.pathname)) {
    navigate('/projects/')
  }

  if (!isLogged && !publicRoutes.includes(location.pathname)) {
    navigate('/login/')
  }

  return (
    <RouterWrapper publicRoutes={publicRoutes}>
      <Suspense fallback={<Loader />}>
        <ErrorBoundary onError={handleError}>

          <ReachRouter>

            <Login path='/login' />
            <SignUp path='/signup' />

            <PrivatePage path='/' >

              <Page404 default />

              <Onboarding path='onboarding' whiteBg />
              <Projects.New path='/projects/new/' />

              <BaseWrapper path='profile'>

                <BaseWrapper path='/'>
                  <BaseWrapper path='source-providers'>
                    <SourceProviders.Summary path='/' />
                    <BaseWrapper path=':sourceProviderId'>
                      <SourceProviders.Details path='/' />
                    </BaseWrapper>

                  </BaseWrapper>
                </BaseWrapper>
              </BaseWrapper>

              <BaseWrapper path='projects'>

                <Page404 default />

                <Projects.Summary path='/' />

                <BaseWrapper path=':projectId'>
                  <ProjectsWrapper path='/' components={Projects.Details} />
                  <ProjectsWrapper path='edit' components={ProjectsPage.Edit} />
                  <Page404 default />

                  <BaseWrapper path='environments'>
                    <ProjectsWrapper path='/' components={Environments.Summary} />
                    <ProjectsWrapper path='add' components={Environments.New} />
                    <BaseWrapper path=':environmentId'>
                      <ProjectsWrapper path='/' components={Environments.Details} />
                      <ProjectsWrapper path='edit' components={Environments.Edit} />
                      <ProjectsWrapper path='/link-servers/' components={LinkServers.Summary} />
                    </BaseWrapper>
                    <Page404 default />
                  </BaseWrapper>

                  <BaseWrapper path='servers'>
                    <ProjectsWrapper path='/' components={Servers.Summary} />
                    <ProjectsWrapper path='add' components={Servers.New} />
                    <ProjectsWrapper path='add/:serverId' components={Servers.New} />
                    <BaseWrapper path=':serverId'>
                      <ProjectsWrapper path='/' components={Servers.Details} />
                    </BaseWrapper>
                    <Page404 default />
                  </BaseWrapper>

                  <BaseWrapper path='cronjobs'>
                    <ProjectsWrapper path='/' components={CronJobs.Summary} />
                    <ProjectsWrapper path='add' components={CronJobs.New} />
                    <BaseWrapper path=':cronJobId'>
                      <ProjectsWrapper path='/' components={CronJobs.Details} />
                    </BaseWrapper>
                    <Page404 default />
                  </BaseWrapper>

                  <BaseWrapper path='daemons'>
                    <ProjectsWrapper path='/' components={Daemons.Summary} />
                    <ProjectsWrapper path='add' components={Daemons.New} />
                    <BaseWrapper path=':daemonId'>
                      <ProjectsWrapper path='/' components={Daemons.Details} />
                    </BaseWrapper>
                    <Page404 default />
                  </BaseWrapper>

                  <BaseWrapper path='network'>
                    <ProjectsWrapper path='/' components={NetworkRules.Summary} />
                    <ProjectsWrapper path='add' components={NetworkRules.New} />
                    <BaseWrapper path=':networkId'>
                      <ProjectsWrapper path='/' components={NetworkRules.Details} />
                    </BaseWrapper>
                    <Page404 default />
                  </BaseWrapper>

                  <BaseWrapper path='ssh-keys'>
                    <ProjectsWrapper path='/' components={SSHKeys.Summary} />
                    <ProjectsWrapper path='add' components={SSHKeys.New} />
                    <BaseWrapper path=':sshKeyId'>
                      <ProjectsWrapper path='/' components={SSHKeys.Details} />
                    </BaseWrapper>
                    <Page404 default />
                  </BaseWrapper>

                  <BaseWrapper path='applications'>
                    <Page404 default />
                    <ProjectsWrapper path='/' components={Applications.Summary} />
                    <ProjectsWrapper path='add' components={Applications.New} />

                    <BaseWrapper path=':applicationId'>
                      <Page404 default />
                      <ProjectsWrapper path='/' components={Applications.Details} />
                      <ApplicationWrapper path='deploy-settings' components={AppDeployments.Edit} />
                      <ApplicationWrapper path='edit' components={ApplicationsOldRemove.Edit} />

                      <BaseWrapper path='deployments'>
                        <ApplicationWrapper path='/' components={Deployments.Summary} />
                        <DeploymentWrapper path=':deployId' components={Deployments.ProcessDeploy} />
                        <Page404 default />
                      </BaseWrapper>

                      <BaseWrapper path='pipeline'>
                        <ApplicationWrapper path='/' components={Pipeline.Summary} />
                        <ApplicationWrapper path='add' components={Pipeline.New} />
                      </BaseWrapper>

                      <BaseWrapper path='variables'>
                        <ApplicationWrapper path='/' components={Variables.Summary} />
                        <ApplicationWrapper path='add' components={Variables.New} />
                      </BaseWrapper>

                      <BaseWrapper path='ssl'>
                        <ApplicationWrapper path='/' components={SSL.New} />
                        <Page404 default />
                      </BaseWrapper>

                    </BaseWrapper>
                  </BaseWrapper>
                </BaseWrapper>
              </BaseWrapper>

              <Page404 default />
            </PrivatePage>

          </ReachRouter>

        </ErrorBoundary>
      </Suspense >
    </RouterWrapper>
  )
}

export default Router
