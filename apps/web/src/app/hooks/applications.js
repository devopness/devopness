import { useProviders } from 'app/redux/providers'
import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'
import { useProjects } from 'app/redux/projects'

export const useApplicationsHook = () => {
  const { openedApplication, upsertApplication } = useApplications()

  const { openedProject } = useProjects()
  const { openedProvider } = useProviders()
  const { openedRepository } = useRepositories()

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
  return (
    { upsertApp }
  )
}

export default useApplicationsHook
