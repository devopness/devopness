import { useState, useEffect } from 'react'

import { useProjects } from '../app/redux/projects'
import { useApplications } from '../app/redux/applications'
import { useDeployments } from '../app/redux/deployments'
import { useEnvironments } from '../redux/environments'
import { useCronJobs } from '../app/redux/cron-jobs'
import { useSSHKeys } from '../app/redux/ssh-keys'
import { useDaemons } from '../app/redux/daemons'
import { useNetwork } from '../redux/network'
import { useSourceProviders } from '../redux/source-providers'
import { useServers } from '../redux/servers'
import { useServices } from '../redux/services'

import useLocation from './useLocation'

interface ListData {
  label?: string;
  link?: string;
  icon?: string;
  imagePath?: string;
}

const breadCrumbs = () => {
  const [pathList, setPathList] = useState<ListData[]>()

  const { location } = useLocation()
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const { openedServer, servers } = useServers()
  const { openedApplication } = useApplications()
  const { openedDeployment, applicationDeployments } = useDeployments()
  const { openedCronJob } = useCronJobs()
  const { openedSSHKey } = useSSHKeys()
  const { openedDaemons } = useDaemons()
  const { openedNetworkRule } = useNetwork()
  const { openedProvider } = useSourceProviders()
  const { openedService } = useServices()

  useEffect(() => {
    const debouncer = setTimeout(() => {
      const breadCrumbsList = []

      const moduleData = {
        project: openedProject.data,
        deployment: openedDeployment.data,
        environment: openedEnvironment.data,
        cronjob: openedCronJob.data,
        sshkey: openedSSHKey.data,
        daemons: openedDaemons.data,
        networkrule: openedNetworkRule.data,
        provider: openedProvider.data,
        application: openedApplication.data,
        server: openedServer.data,
        services: openedService.data,
      }

      if (location.pathname === '/404/') {
        breadCrumbsList.push({
          label: 'Projects',
          link: '/projects/',
        })
      }

      if (location.pathname.includes('/profile/')) {
        breadCrumbsList.push({
          label: 'Profile',
          link: '',
        })

        if (location.pathname.includes('/source-providers/')) {
          breadCrumbsList.push({
            label: 'Sources',
            link: '/profile/source-providers/',
            icon: 'codeBadge'
          })

          if (location.pathname.match('source-providers/[0-9]+/')) {
            const { provider } = moduleData
            if (provider) {
              breadCrumbsList.push({
                label: provider.provider_user_nickname,
                link: `/profile/source-providers/${provider.id}/`,
              })
            }
          }
        }
      }

      if (location.pathname.includes('/projects/')) {
        breadCrumbsList.push({
          label: 'Projects',
          link: '/projects/',
        })

        if (location.pathname.includes('/projects/add/')) {
          breadCrumbsList.push({
            label: 'Add',
            link: '/projects/add/',
          })
        }

        const { project } = moduleData
        if (project) {
          if (project.id && project.name && location.pathname.match('projects/[0-9]+/')) {
            breadCrumbsList.push({
              label: project.name,
              imagePath: project.logo_url,
              link: `/projects/${project.id}/`,
            })

            if (location.pathname.match('projects/[0-9]+/edit/')) {
              breadCrumbsList.push({
                label: 'Edit',
                link: '',
              })
            }

            if (location.pathname.includes('/servers/')) {
              breadCrumbsList.push({
                label: 'Servers',
                link: `/projects/${project.id}/servers/`,
                icon: 'server'
              })
              if (location.pathname.includes('/add/')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }
              if (location.pathname.match('servers/[0-9]+/')) {
                const { server } = moduleData
                if (server) {
                  breadCrumbsList.push({
                    label: server.hostname,
                    link: '',
                  })
                }
                if (location.pathname.includes('/setup/')) {
                  breadCrumbsList.push({
                    label: 'Setup',
                    link: '',
                  })
                }
              }
            }

            if (location.pathname.includes('/applications/')) {
              breadCrumbsList.push({
                label: 'Applications',
                link: `/projects/${project.id}/applications/`,
                icon: 'devices'
              })

              if (location.pathname.includes('/add')) {
                breadCrumbsList.push({
                  label: `Add`,
                  link: `/projects/${project.id}/applications/add/`,
                })
              }
              const { application, deployment } = moduleData
              if (application) {
                if (location.pathname.match('/applications/[0-9]*/') && application.name) {
                  breadCrumbsList.push({
                    label: `${application.name}`,
                    link: `/projects/${project.id}/applications/${application.id}/`,
                  })
                  if (location.pathname.includes('/deploy/')) {
                    breadCrumbsList.push({
                      label: 'Deploy',
                      link: '',
                    })
                  }
                  if (location.pathname.includes('/deployments/')) {
                    breadCrumbsList.push({
                      label: 'Deployments',
                      link: `/projects/${project.id}/applications/${application?.id}/deployments/`,
                    })
                    if (location.pathname.match('/deployments/[0-9]*/')) {
                      if (deployment) {
                        if (deployment.commit?.repository) {
                          breadCrumbsList.push({
                            label: `${deployment.commit?.repository}`,
                            link: `/projects/${project.id}/applications/${application.id}/deployments/${deployment.id}/`,
                          })
                        }
                      }
                    }
                  }
                  if (location.pathname.includes('/variables/')) {
                    breadCrumbsList.push({
                      label: 'Variables',
                      link: `/projects/${project.id}/applications/${application.id}/variables/`,
                    })

                    if (location.pathname.includes('/add/')) {
                      breadCrumbsList.push({
                        label: `Add`,
                        link: `/projects/${project.id}/applications/${application.id}/variables/add/`,
                      })
                    }
                    if (location.pathname.match('variables/[0-9]+/')) {
                      if (location.pathname.includes('/edit/')) {
                        breadCrumbsList.push({
                          label: 'Edit',
                          link: '',
                        })
                      }
                    }
                  }
                  if (location.pathname.includes('/pipeline/')) {
                    breadCrumbsList.push({
                      label: 'Pipeline',
                      link: `/projects/${project.id}/applications/${application?.id}/pipeline/`,
                    })
                    if (location.pathname.includes('/add/')) {
                      breadCrumbsList.push({
                        label: `Add`,
                        link: `/projects/${project.id}/applications/${application?.id}/pipeline/add/`,
                      })
                    }
                  }
                  if (location.pathname.includes('/ssl/')) {
                    breadCrumbsList.push({
                      label: 'SSL',
                      link: `/projects/${project.id}/applications/${application.id}/ssl/`,
                    })
                  }
                  if (location.pathname.match('/applications/[0-9]*/edit')) {
                    breadCrumbsList.push({
                      label: 'Edit',
                      link: '',
                    })
                  }
                  if (location.pathname.match('/applications/[0-9]*/deploy-settings')) {
                    breadCrumbsList.push({
                      label: 'Deploy Settings',
                      link: '',
                    })
                  }
                }
              }
            }

            if (location.pathname.includes('/cronjobs/')) {
              breadCrumbsList.push({
                label: 'Cron Jobs',
                link: `/projects/${project.id}/cronjobs/`,
                icon: 'alarmOn'
              })
              if (location.pathname.includes('/add/')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }
              if (location.pathname.match('cronjobs/[0-9]+/')) {
                const { cronjob } = moduleData
                if (cronjob) {
                  breadCrumbsList.push({
                    label: cronjob.name,
                    link: `/projects/${project.id}/cronjobs/${cronjob.id}/`,
                  })
                }
                if (location.pathname.includes('/edit/')) {
                  breadCrumbsList.push({
                    label: 'Edit',
                    link: ''
                  })
                }
              }
            }

            if (location.pathname.includes('/daemons/')) {
              breadCrumbsList.push({
                label: 'Daemons',
                link: `/projects/${project.id}/daemons/`,
                icon: 'eye2Line'
              })
              if (location.pathname.includes('/add/')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }
              if (location.pathname.match('daemons/[0-9]+/')) {
                const { daemons } = moduleData
                if (daemons) {
                  breadCrumbsList.push({
                    label: daemons.name,
                    link: '',
                  })
                }
              }
            }

            if (location.pathname.includes('/ssh-keys/')) {
              breadCrumbsList.push({
                label: 'SSH Keys',
                link: `/projects/${project.id}/ssh-keys/`,
                icon: 'key'
              })
              if (location.pathname.includes('/add/')) {
                breadCrumbsList.push({
                  label: 'New SSH Keys',
                  link: `/projects/${project.id}/ssh-keys/add/`,
                })
              }
              if (location.pathname.match('ssh-keys/[0-9]+/')) {
                const { sshkey } = moduleData
                if (sshkey) {
                  breadCrumbsList.push({
                    label: sshkey.name,
                    link: `/projects/${project.id}/ssh-keys/${sshkey.id}/`,
                  })
                }
              }
            }

            if (location.pathname.includes('/network/')) {
              breadCrumbsList.push({
                label: 'Network rules',
                link: `/projects/${project.id}/network/`,
                icon: 'security'
              })
              if (location.pathname.includes('/add/')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }
              if (location.pathname.match('network/[0-9]+/')) {
                const { networkrule } = moduleData
                if (networkrule) {
                  breadCrumbsList.push({
                    label: networkrule.name,
                    link: `/projects/${project.id}/network/${networkrule.id}/`,
                  })
                }
              }
            }

            if (location.pathname.includes('/environments/')) {
              breadCrumbsList.push({
                label: 'Environments',
                link: `/projects/${project.id}/environments/`,
                icon: 'cubes'
              })
              if (location.pathname.includes('/add/')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }
              if (location.pathname.match('environments/[0-9]+/')) {
                const { environment } = moduleData
                if (environment) {
                  breadCrumbsList.push({
                    label: environment.name,
                    link: `/projects/${project.id}/environments/${environment.id}/`,
                  })
                }
                if (location.pathname.includes('/edit/')) {
                  breadCrumbsList.push({
                    label: 'Edit',
                    link: '',
                  })
                }
                if (location.pathname.includes('/link-servers/')) {
                  breadCrumbsList.push({
                    label: 'Link servers',
                    link: '',
                  })
                }
              }
            }

            if (location.pathname.includes('/services/')) {
              breadCrumbsList.push({
                label: 'Services',
                link: `/projects/${project.id}/services/`,
                icon: 'fillGearFill'
              })
              if (location.pathname.includes('/add/')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }
              if (location.pathname.match('services/[0-9]+/')) {
                const { services } = moduleData
                if (services) {
                  breadCrumbsList.push({
                    label: services.name_human_readable,
                    link: `/projects/${project.id}/network/${services.id}/`,
                  })
                }
              }
            }
          }
        }
      }
      setPathList(breadCrumbsList)
    }, 200)
    return () => {
      clearTimeout(debouncer)
    }
  }, [
    location.pathname,
    openedProject?.data,
    openedApplication.data,
    applicationDeployments.data,
    openedDeployment?.data,
    openedEnvironment?.data,
    openedCronJob?.data,
    openedSSHKey?.data,
    openedDaemons?.data,
    openedNetworkRule?.data,
    openedProvider?.data,
    openedServer?.data,
    openedService?.data,
    servers?.data,
  ])

  return { pathList }
}

export default breadCrumbs
