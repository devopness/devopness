import { useState, useEffect } from 'react'

import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'

const breadCrumbs = () => {
  const [pathList, setPathList] = useState([])
  const { openedProject, imageCache } = useProjects()
  const { openedApplication } = useApplications()
  const { openedDeployment } = useDeployments()
  const checkImageCache = (project) =>
    imageCache.name === project.name ? imageCache.logo_image : project.logo_url

  useEffect(() => {
    const breadCrumbsList = [{
      label: 'Projects',
      link: '/projects/',
    }]

    if (openedProject.id) {
      breadCrumbsList.push({
        label: openedProject.name,
        imagePath: checkImageCache(openedProject),
        link: `/projects/${openedProject.id}/`,
      })
    }
    if (location.pathname.includes('servers')) {
      breadCrumbsList.push({
        label: 'servers',
        link: `/projects/${openedProject.id}/servers/`,
      })
    }
    if (location.pathname.includes('applications')) {
      breadCrumbsList.push({
        label: 'Applications',
        link: `/projects/${openedProject.id}/applications/`,
      })
      if (location.pathname.match('/applications/[0-9]*/')) {
        breadCrumbsList.push({
          label: `${
            openedApplication &&
            openedApplication.name &&
            openedApplication.name}`,
          link: `/projects/${openedProject && openedProject.id && openedProject.id}/applications/${openedApplication && openedApplication.id && openedApplication.id}/`,
        })
      }
      if (location.pathname.includes('deployments')) {
        breadCrumbsList.push({
          label: `${
            openedDeployment &&
            openedDeployment.data &&
            openedDeployment.data.commit &&
            openedDeployment.data.commit.repository &&
            openedDeployment.data.commit.repository}`,
          link: `/projects/${openedProject && openedProject.id && openedProject.id}/applications/${openedApplication && openedApplication.id && openedApplication.id}/deployments/${openedDeployment.data && openedDeployment.data.id && openedDeployment.data.id}/`,
        })
      }
      if (location.pathname.match('/applications/[0-9]*/edit')) {
        breadCrumbsList.push({
          label: 'Edit App',
          link: '',
        })
      }
    }
    if (location.pathname.includes('tasks')) {
      breadCrumbsList.push({
        label: 'tasks',
        link: `/projects/${openedProject.id}/tasks/`,
      })
    }
    if (location.pathname.includes('processes')) {
      breadCrumbsList.push({
        label: 'processes',
        link: `/projects/${openedProject.id}/processes/`,
      })
    }
    if (location.pathname.includes('ssh-keys')) {
      breadCrumbsList.push({
        label: 'ssh-keys',
        link: `/projects/${openedProject.id}/ssh-keys/`,
      })
    }
    if (location.pathname.includes('network')) {
      breadCrumbsList.push({
        label: 'Network / Redes',
        link: `/projects/${openedProject.id}/network/`,
      })
    }
    setPathList(breadCrumbsList)
  }, [openedProject.name, location.pathname, openedApplication, openedDeployment.data])

  return { pathList }
}

export default breadCrumbs
