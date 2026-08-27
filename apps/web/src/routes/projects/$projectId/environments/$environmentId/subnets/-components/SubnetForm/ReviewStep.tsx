import React, { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { FormText as Text, Review, ReviewBox } from '@devopness/ui-react'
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
  }, [network])

  const networkCidrBlock = useMemo(() => {
    return network?.value?.provision_input?.settings?.cidr_block
  }, [network])

  return (
    <>
      <Text
        title="Review subnet details"
        subTitle="Check your subnet settings."
      />
      <ReviewBox>
        <Review
          content={`Subnet name: ${name || EMPTY_CONTENT}`}
          icon={resourceTypeToIcon.subnet}
          iconBackgroundColor={getColor(resourceTypeToColor.subnet)}
          iconColor={getColor(resourceTypeToBackgroundColor.subnet)}
          isBoldFontWeight
        />
      </ReviewBox>
      <ReviewBox type="default">
        {network?.value?.provider_name && (
          <Review
            content={`Cloud Provider: ${network.value.provider_name_human_readable || EMPTY_CONTENT}`}
            icon={networkProviderIcon}
            iconColor={DETAIL_ICON_COLOR}
            isIconAfterLabel={true}
          />
        )}
        <Review
          content={`Region: ${region?.label || EMPTY_CONTENT}`}
          icon="mapPin"
          iconColor={DETAIL_ICON_COLOR}
        />
        <Review
          content={`Network: ${network?.label || EMPTY_CONTENT}`}
          icon={resourceTypeToIcon.network}
          iconColor={DETAIL_ICON_COLOR}
        />
        {networkCidrBlock && (
          <Review
            content={`Network CIDR Block: ${networkCidrBlock}`}
            icon="storage"
            iconColor={DETAIL_ICON_COLOR}
          />
        )}
        <Review
          content={`Subnet CIDR Block: ${cidr_block || EMPTY_CONTENT}`}
          icon="storage"
          iconColor={DETAIL_ICON_COLOR}
        />
        <Review
          content={`Subnet Type: ${type?.label || EMPTY_CONTENT}`}
          icon="network"
          iconColor={DETAIL_ICON_COLOR}
        />
      </ReviewBox>
      {zone?.label && (
        <ReviewBox type="default">
          <Review
            content={`Zone: ${zone.label}`}
            icon="globe"
            iconColor={DETAIL_ICON_COLOR}
          />
        </ReviewBox>
      )}
    </>
  )
}

export { ReviewStep }
