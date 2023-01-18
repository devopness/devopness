import { useSourceProviders } from '../redux/source-providers'
import { useRepositories } from '../app/redux/repositories'
import { useApplications } from '../app/redux/applications'
import { useProjects } from '../app/redux/projects'

interface EnvironmentsData {
  value: string;
  label: string;
  servers: any[];
}

interface AppData{
  name: string;
  framework: string;
  programming_language: string;
  publicDirectory?: string;
  root_directory?: string;
  source_provider_id?: string;
  repository: any;
  deployment_settings?: any[];
  entrypoint?: string;
  environment?: EnvironmentsData;
  languageAndFramework: any;
}

export const useApplicationsHook = () => {
  const {
    openedApplication,
    updateApplication,
    addApplication,
    resetOpenedApplication
  } = useApplications()

  const { openedProject } = useProjects()
  const { openedProvider } = useSourceProviders()
  const { openedRepository, resetOpenedRepository } = useRepositories()

  const createApp = (data: AppData) => {
    const { language, framework, deploymentSettings } = data.languageAndFramework.value

    const [newDeploymentSettings] = deploymentSettings

    if (newDeploymentSettings) {
      newDeploymentSettings.environment_id = data?.environment?.value
    }

    const newApplicationData = {
      'name': data.name,
      'framework': framework,
      'programming_language': language,
      'public_directory': data?.publicDirectory,
      'root_directory': data?.root_directory,
      'source_provider_id': openedProvider?.id,
      'repository': openedRepository?.data?.full_name,
      'deployment_settings': [newDeploymentSettings],
      'entrypoint': data?.entrypoint,
      'environments': [
        {
          id: data?.environment?.value,
          name: data?.environment?.label,
          servers: []
        }
      ]
    }

    addApplication(newApplicationData)
  }

  const updateApp = (data: AppData) => {
    const { language, framework } = data.languageAndFramework.value

    if (openedApplication && openedApplication.data.id) {
      const newApplicationData = {
        ...openedApplication,
        'name': data?.name,
        'framework': framework,
        'programming_language': language,
        'project_id': openedProject.data?.id,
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
    }
  }

  return { createApp, updateApp, resetApplication }
}

export default useApplicationsHook
