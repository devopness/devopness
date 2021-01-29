import React, { useMemo, Suspense } from 'react'
import { Router as ReachRouter, navigate } from '@reach/router'

import { useAuth } from '../../../redux/auth'

import Loader from 'app/components/core/Loader'
import ErrorBoundary from 'app/components/core/ErrorBoundary'
import { useNotifications } from 'app/hooks/notification'

// INFO Route Wrappers
import RouterNavigate from '../../../router/wrappers/RouterNavigate'
import BaseWrapper from './wrappers/Base'
import ProjectsWrapper from './wrappers/ProjectsWrapper'
import OpenedProjectWrapper from './wrappers/OpenedProjectWrapper'
import ApplicationWrapper from './wrappers/ApplicationWrapper'
import OpenedServiceWrapper from './wrappers/OpenedServiceWrapper'
import DeploymentsWrapper from '../../../router/wrappers/DeploymentsWrapper'
import OpenedDeploymentWrapper from '../../../router/wrappers/OpenedDeploymentWrapper'
import PublicWrapper from '../../../router/wrappers/PublicWrapper'

// INFO Routes
import AppDeployments from 'app/pages/Applications/Deployments'
import ProjectsOldRemove from 'app/pages/Projects'
import Page404 from 'app/pages/404'

import Login from '../../../pages/Account/Login'
import SignUp from '../../../pages/Account/SignUp'
import ForgotPassword from '../../../pages/Account/ForgotPassword'
import ResetPassword from '../../../pages/Account/ResetPassword'

import Servers from '../../../pages/Servers'
import Environments from '../../../pages/Environments'
import LinkServers from '../../../pages/Environments/LinkServers'
import Projects from '../../../pages/Projects'
import CronJobs from '../../../pages/CronJobs'
import SSHKeys from '../../../pages/SSHKeys'
import Daemons from '../../../pages/Daemons'
import NetworkRules from '../../../pages/NetworkRules'
import SourceProviders from '../../../pages/Profile/SourceProviders'
import Applications from '../../../pages/Applications'
import Deployments from '../../../pages/Applications/Deployments'
import Deploy from '../../../pages/Applications/Deploy'
import Variables from '../../../pages/Applications/Variables'
import SSL from '../../../pages/Applications/SSL'
import Pipeline from '../../../pages/Applications/Pipeline'
import Services from '../../../pages/Services'
import ProgressViewerUtils from '../../../utils/ProgressViewerUtils'

// INFO Template
import PrivatePage from './templates/PrivatePage'

const Router = () => {
  const { validateAuthKey, isLogged, loading } = useAuth()
  const { notifyWarning } = useNotifications()

  useMemo(() => {
    validateAuthKey()
  }, [])

  useMemo(() => {
    if (location.href[location.href.length - 1] !== '/') {
      location.replace(`${location.href}/`)
    }
  }, [location.href])

  const publicRoutes = [
    '/login/',
    '/signup/',
    '/forgot-password/',
    '/profile/reset-password',
    '/profile/confirm-subscription',
  ]

  const handleError = () => {
    notifyWarning('Oops... Something went wrong')
    navigate('/404/')
  }

  if (!loading.authKey) {
    if (!isLogged && !publicRoutes.includes(location.pathname)) {
      navigate('/login/')
    } else if (isLogged && publicRoutes.includes(location.pathname)) {
      navigate('/projects/')
    }
  }

  if (location.pathname === '/') {
    navigate('/login/')
  }

  return (
    <RouterNavigate publicRoutes={publicRoutes}>
      <Suspense fallback={<Loader />}>
        <ErrorBoundary onError={handleError}>

          <ReachRouter>

            <PublicWrapper path='/'>
              <Login path='login' />
              <Login path='/profile/confirm-subscription' />

              <SignUp path='/signup' />
              <ForgotPassword path='/forgot-password' />
              <ResetPassword path='/profile/reset-password' />

              <PrivatePage path='/' >
                <Page404 default />

                <Projects.New path='/projects/add/' />

                <BaseWrapper path='profile'>
                  <Page404 default />
                  <BaseWrapper path='/'>
                    <Page404 default />

                    <BaseWrapper path='source-providers'>
                      <Page404 default />
                      <SourceProviders.Summary path='/' />

                      <BaseWrapper path=':sourceProviderId'>
                        <Page404 default />
                        <SourceProviders.Details path='/' />
                      </BaseWrapper>

                    </BaseWrapper>

                  </BaseWrapper>

                </BaseWrapper>

                <BaseWrapper path='projects'>
                  <Page404 default />
                  <ProjectsWrapper path='/' components={ProjectsOldRemove.Summary} />

                  <BaseWrapper path=':projectId'>

                    <Page404 default />
                    <OpenedProjectWrapper path='/' components={ProjectsOldRemove.Details} />
                    <OpenedProjectWrapper path='edit' components={Projects.Edit} />

                    <BaseWrapper path='environments'>
                      <Page404 default />
                      <OpenedProjectWrapper path='/' components={Environments.Summary} />
                      <OpenedProjectWrapper path='add' components={Environments.New} />

                      <BaseWrapper path=':environmentId'>
                        <Page404 default />
                        <OpenedProjectWrapper path='/' components={Environments.Details} />
                        <OpenedProjectWrapper path='edit' components={Environments.Edit} />
                        <OpenedProjectWrapper path='/link-servers/' components={LinkServers.Summary} />
                      </BaseWrapper>
                    </BaseWrapper>

                    <BaseWrapper path='servers'>
                      <Page404 default />
                      <OpenedProjectWrapper path='/' components={Servers.Summary} />
                      <OpenedProjectWrapper path='add' components={Servers.New} />

                      <BaseWrapper path=':serverId'>
                        <Page404 default />
                        <OpenedProjectWrapper path='/setup/' components={Servers.Setup} />
                        <OpenedProjectWrapper path='/' components={Servers.Details} />
                        <OpenedProjectWrapper path='/redefine-connection/' components={Servers.Edit} />
                      </BaseWrapper>
                    </BaseWrapper>

                    <BaseWrapper path='cronjobs'>
                      <Page404 default />
                      <OpenedProjectWrapper path='/' components={CronJobs.Summary} />
                      <OpenedProjectWrapper path='add' components={CronJobs.New} />

                      <BaseWrapper path=':cronJobId'>
                        <Page404 default />
                        <OpenedProjectWrapper path='/' components={CronJobs.Details} />
                        <OpenedProjectWrapper path='edit' components={CronJobs.Edit} />
                      </BaseWrapper>
                    </BaseWrapper>

                    <BaseWrapper path='daemons'>
                      <Page404 default />
                      <OpenedProjectWrapper path='/' components={Daemons.Summary} />
                      <OpenedProjectWrapper path='add' components={Daemons.New} />

                      <BaseWrapper path=':daemonId'>
                        <Page404 default />
                        <OpenedProjectWrapper path='/' components={Daemons.Details} />
                        <OpenedProjectWrapper path='edit' components={Daemons.Edit} />
                      </BaseWrapper>
                    </BaseWrapper>

                    <BaseWrapper path='network'>
                      <Page404 default />
                      <OpenedProjectWrapper path='/' components={NetworkRules.Summary} />
                      <OpenedProjectWrapper path='add' components={NetworkRules.New} />

                      <BaseWrapper path=':networkId'>
                        <Page404 default />
                        <OpenedProjectWrapper path='/' components={NetworkRules.Details} />
                      </BaseWrapper>
                    </BaseWrapper>

                    <BaseWrapper path='ssh-keys'>
                      <Page404 default />
                      <OpenedProjectWrapper path='/' components={SSHKeys.Summary} />
                      <OpenedProjectWrapper path='add' components={SSHKeys.New} />

                      <BaseWrapper path=':sshKeyId'>
                        <Page404 default />
                        <OpenedProjectWrapper path='/' components={SSHKeys.Details} />
                      </BaseWrapper>
                    </BaseWrapper>

                    <BaseWrapper path='applications'>

                      <Page404 default />
                      <OpenedProjectWrapper path='/' components={Applications.Summary} />
                      <OpenedProjectWrapper path='add' components={Applications.New} />

                      <BaseWrapper path=':applicationId'>

                        <Page404 default />
                        <OpenedProjectWrapper path='/' components={Applications.Details} />
                        <ApplicationWrapper path='edit' components={Applications.Edit} />
                        <ApplicationWrapper path='deploy-settings' components={AppDeployments.Edit} />

                        <BaseWrapper path='deploy'>
                          <Page404 default />
                          <ApplicationWrapper path='/' components={Deploy.New} />
                        </BaseWrapper>

                        <DeploymentsWrapper path='/deployments/'>
                          <Deployments.Summary path='/' />
                        </DeploymentsWrapper>
                        <OpenedDeploymentWrapper path='/deployments/:deployId'>
                          <Deployments.ProgressViewer path='/' />
                        </OpenedDeploymentWrapper>

                        <BaseWrapper path='pipeline'>
                          <Page404 default />
                          <ApplicationWrapper path='/' components={Pipeline.Summary} />
                          <ApplicationWrapper path='add' components={Pipeline.New} />
                        </BaseWrapper>

                        <BaseWrapper path='variables'>
                          <Page404 default />
                          <ApplicationWrapper path='/' components={Variables.Summary} />
                          <ApplicationWrapper path='add' components={Variables.New} />
                          <ApplicationWrapper path='/:variableId/edit/' components={Variables.Edit} />
                        </BaseWrapper>

                        <BaseWrapper path='ssl'>
                          <Page404 default />
                          <ApplicationWrapper path='/' components={SSL.New} />
                        </BaseWrapper>

                      </BaseWrapper>

                    </BaseWrapper>

                    <BaseWrapper path='services'>
                      <Page404 default />
                      <OpenedProjectWrapper path='/' components={Services.Summary} />
                      <OpenedProjectWrapper path='add' components={Services.New} />

                      <BaseWrapper path=':serviceId'>
                        <Page404 default />
                        <OpenedProjectWrapper path='/' components={Services.Details} />
                        <OpenedServiceWrapper path='/actions/:actionId/' components={ProgressViewerUtils} />
                      </BaseWrapper>

                    </BaseWrapper>

                  </BaseWrapper>

                </BaseWrapper>

              </PrivatePage>
            </PublicWrapper>

          </ReachRouter>

        </ErrorBoundary>
      </Suspense >
    </RouterNavigate>
  )
}

export default Router
