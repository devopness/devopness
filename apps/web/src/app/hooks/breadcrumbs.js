import { useState, useEffect } from 'react'

import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'
import { useEnvironments } from 'app/redux/environments'
import { useCronJobs } from 'app/redux/cron-jobs'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useDaemons } from 'app/redux/daemons'
import { useNetwork } from 'app/redux/network'
import { useProviders } from 'app/redux/providers'
import { useServers } from 'app/redux/servers'
import useLocation from 'app/hooks/useLocation'

const breadCrumbs = () => {
  const [pathList, setPathList] = useState([])
  const { location } = useLocation()
  const { openedProject, imageCache } = useProjects()
  const { openedApplication } = useApplications()
  const { openedDeployment } = useDeployments()
  const { openedEnvironment } = useEnvironments()
  const { openedCronJob } = useCronJobs()
  const { openedSSHKey } = useSSHKeys()
  const { openedDaemons } = useDaemons()
  const { openedNetworkRule } = useNetwork()
  const { openedProvider } = useProviders()
  const { openedServer } = useServers()

  const checkImageCache = (project) => (imageCache.name === project.name) ? imageCache.logo_image : project.logo_url

  useEffect(() => {
    const debouncer = setTimeout(() => {
      const breadCrumbsList = []

      if (location.pathname === '/404/') {
        breadCrumbsList.push({
          label: 'Projects',
          link: '/projects/',
        })
      }

      if (location.pathname.includes('onboarding')) {
        breadCrumbsList.push({
          label: 'Onboarding',
          link: '',
        })
      }

      if (location.pathname.includes('profile')) {
        breadCrumbsList.push({
          label: 'Profile',
          link: '',
        })

        if (location.pathname.includes('source-providers')) {
          breadCrumbsList.push({
            label: 'Source Providers',
            link: '/profile/source-providers/',
          })

          if (location.pathname.match('source-providers/[0-9]+/')) {
            if (openedProvider.data) {
              const { provider, id } = openedProvider.data
              breadCrumbsList.push({
                label: provider,
                link: `/profile/source-providers/${id}/`,
              })
            }
          }
        }
      }

      if (location.pathname.includes('projects')) {
        breadCrumbsList.push({
          label: 'Projects',
          link: '/projects/',
        })

        if (location.pathname.includes('/projects/new/')) {
          breadCrumbsList.push({
            label: 'New Project',
            link: '/projects/new/',
          })
        }

        if (openedProject?.id) {
          if (openedProject?.name && location.pathname.match('projects/[0-9]+/')) {
            breadCrumbsList.push({
              label: openedProject?.name,
              imagePath: checkImageCache(openedProject),
              link: `/projects/${openedProject.id}/`,
            })

            if (location.pathname.match('projects/[0-9]+/edit')) {
              breadCrumbsList.push({
                label: 'Edit',
                link: '',
              })
            }

            if (location.pathname.includes('/servers/')) {
              breadCrumbsList.push({
                label: 'Servers',
                link: `/projects/${openedProject.id}/servers/`,
                icon: 'server'
              })
              if (location.pathname.includes('add')) {
                breadCrumbsList.push({
                  label: 'New Server',
                  link: `/projects/${openedProject.id}/servers/add`,
                })
              }
              if (location.pathname.match('servers/[0-9]+/')) {
                if (openedServer.id) {
                  const { hostname } = openedServer
                  breadCrumbsList.push({
                    label: hostname,
                    link: '',
                  })
                }
              }
            }

            if (location.pathname.includes('applications')) {
              breadCrumbsList.push({
                label: 'Applications',
                link: `/projects/${openedProject.id}/applications/`,
                icon: 'devices'
              })

              if (location.pathname.includes('/add')) {
                breadCrumbsList.push({
                  label: `Add`,
                  link: `/projects/${openedProject.id}/applications/add/`,
                })
              }

              if (location.pathname.match('/applications/[0-9]*/') && openedApplication?.name) {
                breadCrumbsList.push({
                  label: `${openedApplication?.name}`,
                  link: `/projects/${openedProject.id}/applications/${openedApplication?.id}/`,
                })
                if (location.pathname.includes('deployments')) {
                  breadCrumbsList.push({
                    label: 'Last deployments',
                    link: `/projects/${openedProject.id}/applications/${openedApplication?.id}/deployments/`,
                  })
                  if (location.pathname.match('/deployments/[0-9]*/')) {
                    if (openedDeployment?.data?.commit?.repository) {
                      breadCrumbsList.push({
                        label: `${openedDeployment?.data?.commit?.repository}`,
                        link: `/projects/${openedProject.id}/applications/${openedApplication?.id}/deployments/${openedDeployment?.data?.id}/`,
                      })
                    }
                  }
                }
                if (location.pathname.includes('variables')) {
                  breadCrumbsList.push({
                    label: 'Variables',
                    link: `/projects/${openedProject.id}/applications/${openedApplication?.id}/variables/`,
                  })
                  if (location.pathname.match('/deployments/[0-9]*/')) {
                    if (openedDeployment?.data?.commit?.repository) {
                      breadCrumbsList.push({
                        label: `${openedDeployment?.data?.commit?.repository}`,
                        link: `/projects/${openedProject.id}/applications/${openedApplication?.id}/deployments/${openedDeployment?.data?.id}/`,
                      })
                    }
                  }
                }
                if (location.pathname.includes('ssl')) {
                  breadCrumbsList.push({
                    label: 'SSL',
                    link: `/projects/${openedProject.id}/applications/${openedApplication?.id}/ssl/`,
                  })
                }
                if (location.pathname.match('/applications/[0-9]*/edit')) {
                  breadCrumbsList.push({
                    label: 'General Settings',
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

            if (location.pathname.includes('cronjobs')) {
              breadCrumbsList.push({
                label: 'Cron Jobs',
                link: `/projects/${openedProject.id}/cronjobs/`,
                icon: 'alarmOn'
              })

              if (location.pathname.includes('add')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }

              if (location.pathname.match('cronjobs/[0-9]+/')) {
                if (openedCronJob.data) {
                  const { name } = openedCronJob.data
                  breadCrumbsList.push({
                    label: name,
                    link: `/projects/${openedProject.id}/cronjobs/`,
                  })
                }
              }
            }

            if (location.pathname.includes('daemons')) {
              breadCrumbsList.push({
                label: 'Daemons',
                link: `/projects/${openedProject.id}/daemons/`,
                icon: 'eye2Line'
              })
              if (location.pathname.includes('add')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }
              if (location.pathname.match('daemons/[0-9]+/')) {
                if (openedDaemons.data) {
                  const { name } = openedDaemons.data
                  breadCrumbsList.push({
                    label: name,
                    link: '',
                  })
                }
              }
            }

            if (location.pathname.includes('ssh-keys')) {
              breadCrumbsList.push({
                label: 'SSH Keys',
                link: `/projects/${openedProject.id}/ssh-keys/`,
                icon: 'key'
              })
              if (location.pathname.includes('add')) {
                breadCrumbsList.push({
                  label: 'New SSH Keys',
                  link: `/projects/${openedProject.id}/ssh-keys/add/`,
                })
              }
              if (location.pathname.match('ssh-keys/[0-9]+/')) {
                if (openedSSHKey.data) {
                  const { name, id } = openedSSHKey.data
                  breadCrumbsList.push({
                    label: name,
                    link: `/projects/${openedProject.id}/ssh-keys/${id}/`,
                  })
                }
              }
            }

            if (location.pathname.includes('network')) {
              breadCrumbsList.push({
                label: 'Network rules',
                link: `/projects/${openedProject.id}/network/`,
                icon: 'security'
              })
              if (location.pathname.includes('add')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }
              if (location.pathname.match('network/[0-9]+/')) {
                if (openedNetworkRule.data) {
                  const { name, id } = openedNetworkRule.data
                  breadCrumbsList.push({
                    label: name,
                    link: `/projects/${openedProject.id}/network/${id}/`,
                  })
                }
              }
            }

            if (location.pathname.includes('environments')) {
              breadCrumbsList.push({
                label: 'Environments',
                link: `/projects/${openedProject?.id}/environments/`,
                icon: 'cubes'
              })
              if (location.pathname.includes('add')) {
                breadCrumbsList.push({
                  label: 'Add',
                  link: '',
                })
              }
              if (location.pathname.match('environments/[0-9]+/')) {
                if (openedEnvironment.data) {
                  const { id, name } = openedEnvironment.data
                  breadCrumbsList.push({
                    label: name,
                    link: `/projects/${openedProject.id}/environments/${id}/`,
                  })
                }
                if (location.pathname.includes('edit')) {
                  breadCrumbsList.push({
                    label: 'Edit',
                    link: '',
                  })
                }
                if (location.pathname.includes('link-servers')) {
                  breadCrumbsList.push({
                    label: 'Link servers',
                    link: '',
                  })
                }
              }
            }

            if (location.pathname.includes('services')) {
              breadCrumbsList.push({
                label: 'Services',
                link: `/projects/${openedProject.id}/services/`,
                icon: 'gearWideConnected'
              })
              if (location.pathname.includes('new')) {
                breadCrumbsList.push({
                  label: 'New Service',
                  link: '',
                })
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
    openedProject.name,
    openedApplication,
    openedDeployment.data,
    openedEnvironment.data,
    openedCronJob.data,
    openedSSHKey.data,
    openedDaemons.data,
    openedNetworkRule.data,
    openedProvider.data,
    openedServer
  ])

  return { pathList }
}

export default breadCrumbs
