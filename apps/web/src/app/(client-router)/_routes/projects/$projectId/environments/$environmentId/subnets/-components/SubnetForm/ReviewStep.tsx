import React, { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

const DETAIL_ICON_COLOR = getColor('slate.400')

function ReviewStep() {
  const { watch } = useFormContext()

  const name = watch('name')
  const type = watch('type')
  const region = watch('region')
  const zone = watch('zone')
  const cidr_block = watch('cidr_block')
  const network = watch('network')

  const networkProviderIcon = useMemo(() => {
    if (!network?.value?.provider_name) return undefined
    return network.value.provider_name
  }, [
    network,
  ])

  const networkCidrBlock = useMemo(() => {
    return network?.value?.provision_input?.settings?.cidr_block
  }, [
    network,
  ])

  return (
    <>
      <Text
        title="Review subnet details"
        subTitle="Check your subnet settings."
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`Subnet name: ${name || EMPTY_CONTENT}`}
          icon={resourceTypeToIcon.subnet}
          iconBackgroundColor={getColor(resourceTypeToColor.subnet)}
          iconColor={getColor(resourceTypeToBackgroundColor.subnet)}
          fontWeightBold
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        {network?.value?.provider_name && (
          <ReviewContentComponent
            content={`Cloud Provider: ${network.value.provider_name_human_readable || EMPTY_CONTENT}`}
            icon={networkProviderIcon}
            iconColor={DETAIL_ICON_COLOR}
            isIconAfterLabel={true}
          />
        )}
        <ReviewContentComponent
          content={`Region: ${region?.label || EMPTY_CONTENT}`}
          icon="mapPin"
          iconColor={DETAIL_ICON_COLOR}
        />
        <ReviewContentComponent
          content={`Network: ${network?.label || EMPTY_CONTENT}`}
          icon={resourceTypeToIcon.network}
          iconColor={DETAIL_ICON_COLOR}
        />
        {networkCidrBlock && (
          <ReviewContentComponent
            content={`Network CIDR Block: ${networkCidrBlock}`}
            icon="storage"
            iconColor={DETAIL_ICON_COLOR}
          />
        )}
        <ReviewContentComponent
          content={`Subnet CIDR Block: ${cidr_block || EMPTY_CONTENT}`}
          icon="storage"
          iconColor={DETAIL_ICON_COLOR}
        />
        <ReviewContentComponent
          content={`Subnet Type: ${type?.label || EMPTY_CONTENT}`}
          icon="network"
          iconColor={DETAIL_ICON_COLOR}
        />
      </ReviewBoxComponent>
      {zone?.label && (
        <ReviewBoxComponent type="default">
          <ReviewContentComponent
            content={`Zone: ${zone.label}`}
            icon="globe"
            iconColor={DETAIL_ICON_COLOR}
          />
        </ReviewBoxComponent>
      )}
    </>
  )
}

export { ReviewStep }
