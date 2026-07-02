import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { isConfigFileSymlink } from 'src/components/Forms/ConfigurationFiles/helpers'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'

interface FileDetailsProps {
  fileId: number
  resourceId: number
  resourceType: ResourceTypePlural
}

function FileDetails({ fileId, resourceId, resourceType }: FileDetailsProps) {
  const { data: file, isLoading } = useConfigFile({
    variableId: fileId,
    resourceId: resourceId,
    resourceType: resourceType,
  })

  if (isLoading || !file) return <Loading />

  const isSymlink = isConfigFileSymlink(file)
  const kindLabel = isSymlink ? 'Symbolic link' : 'File'

  const detailsToComponent: Details[] = [
    {
      label: 'Configuration File',
      items: [
        resourceDataToDetails.name(file),
        {
          label: 'Kind',
          value: kindLabel,
        },
        isSymlink
          ? {
              label: 'Link target',
              value: file.value,
              copyToClipboard: true,
            }
          : resourceDataToDetails.value(file),
        resourceDataToDetails.description(file),
      ],
    },
    {
      label: '',
      items: [
        resourceDataToDetails.created_at(file),
        resourceDataToDetails.updated_at(file),
        resourceDataToDetails.created_by_user(file),
      ],
    },
  ]

  return <ViewDetails data={detailsToComponent} />
}

export { FileDetails }
