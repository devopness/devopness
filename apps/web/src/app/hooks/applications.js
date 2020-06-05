import { useProviders } from 'app/redux/providers'
import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'
import { useProjects } from 'app/redux/projects'

export const useApplicationsHook = () => {
  const {
    openedApplication,
    updateApplication,
    addApplication,
    resetOpenedApplication
  } = useApplications()

  const { openedProject } = useProjects()
  const { openedProvider, resetOpenedProvider } = useProviders()
  const { openedRepository, resetOpenedRepository } = useRepositories()

  const createApp = (data) => {
    const { language, framework, deploymentSettings } = data.languageAndFramework.value

    const newApplicationData = {
      'name': data.name,
      'framework': framework,
      'programming_language': language,
      'project_id': openedProject?.id,
      'public_directory': data?.publicDirectory,
      'root_directory': data?.root_directory,
      'source_provider_id': openedProvider?.id,
      'repository': openedRepository?.data?.full_name,
      'entrypoint': data?.entrypoint,
      'deployment_settings': deploymentSettings,
    }

    addApplication(newApplicationData)
  }

  const updateApp = (data) => {
    const { language, framework } = data.languageAndFramework.value

    if (openedApplication && openedApplication.id) {
      const newApplicationData = {
        ...openedApplication,
        'name': data?.name,
        'framework': framework,
        'programming_language': language,
        'project_id': openedProject?.id,
        'public_directory': data?.publicDirectory,
        'root_directory': data?.root_directory,
        'source_provider_id': openedProvider?.id,
        'repository': data?.repository?.value?.full_name,
        'entrypoint': data?.entrypoint,
      }

      updateApplication(newApplicationData)
    }
  }

  const resetApplication = () => {
    if (location.pathname.includes('new') && openedProvider) {
      openedApplication && resetOpenedApplication()
      openedRepository?.data && resetOpenedRepository()
      openedProvider && resetOpenedProvider()
    }
  }

  return { createApp, updateApp, resetApplication }
}

export default useApplicationsHook
