import React, { useMemo } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import type { FormData } from '.'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { useEnvironment } from 'src/services/hooks/environment'
import { useServers } from 'src/services/hooks/servers'
import int from 'src/utils/int'

function ReviewStep() {
  const { data: environment } = useEnvironment(
    int(
      new URL(window.location.href).pathname.match(/environments\/(\d+)/)?.[1]
    )
  )
  const { convertToHostname } = useServers({
    environmentId: undefined,
  })

  const {
    credential_provider: credentialProvider,
    ip_address: ipAddress,
    ssh_port: sshPort,
    instance,
    region,
    name,
    storage_size: storageSize,
    network,
    subnet,
    server_os: serverOs,
    os_version_code: osVersionCode,
  } = useFormValues<FormData>()
  const provider = credentialProvider?.value as
    | `${SdkModels.StaticCloudProviderCode}`
    | undefined

  const headerInformation = useMemo(
    () => ({
      hostname: convertToHostname(name ?? '') || EMPTY_CONTENT,
      environment: environment?.name || EMPTY_CONTENT,
    }),
    [
      name,
      environment,
      convertToHostname,
    ]
  )

  const providers = useMemo(
    () => ({
      region: region?.label || EMPTY_CONTENT,
      instance: instance?.label || EMPTY_CONTENT,
      details: instance?.labelDescription || EMPTY_CONTENT,
    }),
    [
      instance,
      region,
    ]
  )

  const nameIconProvider = useMemo(() => {
    if (provider === SdkModels.StaticCloudProviderCode.SelfHosted)
      return 'server'
    return provider ?? ''
  }, [
    provider,
  ])

  return (
    <>
      <Text
        title={`Review ${label.server} launch actions details`}
        subTitle={`
          Check your settings and also know what actions Devopness will perform
          on your ${label.server}.
        `}
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`Hostname: ${headerInformation.hostname}`}
          icon={resourceTypeToIcon.server}
          iconBackgroundColor={getColor(resourceTypeToColor.server)}
          iconColor={getColor(resourceTypeToBackgroundColor.server)}
          fontWeightBold
        />
        <ReviewContentComponent
          content={`${label.environment}: ${headerInformation.environment}`}
          icon={resourceTypeToIcon.environment}
          iconBackgroundColor={getColor(resourceTypeToColor.environment)}
          iconColor={getColor(resourceTypeToBackgroundColor.environment)}
          fontWeightBold
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ConditionalComponent
          condition={provider !== SdkModels.StaticCloudProviderCode.SelfHosted}
        >
          <ReviewContentComponent
            content={`${label.cloudProvider}: ${
              credentialProvider?.label || EMPTY_CONTENT
            }`}
            icon={nameIconProvider}
            iconColor={getColor('slate.400')}
            isIconAfterLabel={true}
          />
          <ReviewContentComponent
            content={`Region: ${providers.region}`}
            icon="mapPin"
            iconColor={getColor('slate.400')}
          />
          <ReviewContentComponent
            content={`${label.network}: ${(network?.value !== 'add-network' && network?.value?.name) || 'default'}`}
            icon={resourceTypeToIcon.network}
            iconColor={getColor('slate.400')}
          />
          <ReviewContentComponent
            content={`${label.subnet}: ${(subnet?.value !== 'add-subnet' && subnet?.value?.name) || 'default'}`}
            icon={resourceTypeToIcon.subnet}
            iconColor={getColor('slate.400')}
          />
          <ReviewContentComponent
            content={`Instance: ${providers.instance}`}
            icon={resourceTypeToIcon.server}
            iconColor={getColor('slate.400')}
          />
          <ReviewContentComponent
            content={`Details: ${providers.details}`}
            icon="storage"
            iconColor={getColor('slate.400')}
          />
          <ReviewContentComponent
            content={`Disk size: ${storageSize} GB`}
            icon="plusCircle"
            iconColor={getColor('slate.400')}
          />
        </ConditionalComponent>
        <ConditionalComponent
          condition={provider === SdkModels.StaticCloudProviderCode.SelfHosted}
        >
          <ReviewContentComponent
            content={`Public IP Address: ${ipAddress}`}
            icon="mapPin"
            iconColor={getColor('slate.400')}
          />
          <ReviewContentComponent
            content={`SSH Port: ${sshPort}`}
            icon="shieldOutline"
            iconColor={getColor('slate.400')}
          />
        </ConditionalComponent>
        <ReviewContentComponent
          content={`${label.server} OS: ${serverOs?.label} ${osVersionCode?.label}`}
          icon={serverOs?.icon}
          isIconAfterLabel={true}
        />
      </ReviewBoxComponent>
    </>
  )
}

export default ReviewStep
