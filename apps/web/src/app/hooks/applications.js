import { useProviders } from 'app/redux/providers'
import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'
import { useProjects } from 'app/redux/projects'

export const useApplicationsHook = () => {
  const { openedApplication, upsertApplication, resetOpenedApplication } = useApplications()

  const { openedProject } = useProjects()
  const { openedProvider, resetOpenedProvider } = useProviders()
  const { openedRepository, resetOpenedRepository } = useRepositories()

  const upsertApp = (data) => {
    const { language, framework, deploymentSettings } = data.languageAndFramework.value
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
      upsertApplication(newApplicationData)
    } else {
      const newApplicationData = {
        'name': data.name,
        'framework': framework,
        'programming_language': language,
        'project_id': openedProject?.id,
        'public_directory': data?.publicDirectory,
        'root_directory': data?.root_directory,
        'source_provider_id': openedProvider?.id,
        'repository': openedRepository?.full_name,
        'entrypoint': data?.entrypoint,
        'deployment_settings': deploymentSettings,
      }
      upsertApplication(newApplicationData)
    }
  }
  console.log('openedApplication')
  console.log(openedApplication)
  console.log('openedRepository')
  console.log(openedRepository)
  console.log('openedProvider')
  console.log(openedProvider)

  const resetApp = () => {
    if (location.pathname.includes('new') && openedProvider) {
      openedApplication && resetOpenedApplication()
      openedRepository && resetOpenedRepository()
      openedProvider && resetOpenedProvider()
    }
  }
  return (
    { upsertApp, resetApp }
  )
}

export default useApplicationsHook
