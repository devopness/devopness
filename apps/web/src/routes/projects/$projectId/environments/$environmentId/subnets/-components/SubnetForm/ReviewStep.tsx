import { useMemo } from 'react'
import { FormText, Review, ReviewBox } from '@devopness/ui-react'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'

import type { FormData } from './index'

const DETAIL_ICON_COLOR = getColor('slate.400')

function ReviewStep() {
  const { name, type, region, zone, cidr_block, network } =
    useFormValuesV7<FormData>()
  const networkValue =
    network?.value && typeof network.value === 'object'
      ? network.value
      : undefined

  const networkProviderIcon = useMemo(() => {
    if (!networkValue?.provider_name) return undefined
    return networkValue.provider_name
  }, [networkValue])

  const networkCidrBlock = useMemo(() => {
    const settings = networkValue?.provision_input?.settings
    return settings && 'cidr_block' in settings
      ? settings.cidr_block
      : undefined
  }, [networkValue])

  return (
    <>
      <FormText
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
        {networkValue?.provider_name && (
          <Review
            content={`Cloud Provider: ${networkValue.provider_name_human_readable || EMPTY_CONTENT}`}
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
