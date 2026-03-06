import { Alert } from '@devopness/ui-react'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'

import type { FormProps } from './index'

interface ReviewStepProps {
  originalUrlSlug?: string
}

function ReviewStep({ originalUrlSlug }: ReviewStepProps) {
  const formValues = useFormValues<FormProps>()

  const hasUrlSlugChanged =
    originalUrlSlug &&
    formValues.urlSlug?.toLowerCase() !== originalUrlSlug.toLowerCase()

  const iconColor = getColor('slate.400')

  return (
    <>
      <Text
        title={`Review ${label.organization} details`}
        subTitle={`Check your ${label.organization} settings before saving.`}
      />
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Name: ${formValues.name}`}
          icon={resourceTypeToIcon['organization']}
          iconColor={iconColor}
        />
        <ReviewContentComponent
          content={`URL Slug: ${formValues.urlSlug}`}
          icon="link"
          iconColor={iconColor}
        />
      </ReviewBoxComponent>

      {hasUrlSlugChanged && (
        <div style={{ marginTop: '1rem' }}>
          <Alert
            type="warning"
            alertDescription={`You have changed the URL Slug from "${originalUrlSlug}" to "${formValues.urlSlug}".
This will break existing bookmarks, links, and integrations. Make sure to update all references to this organization.`}
            noPadding={true}
          />
        </div>
      )}
    </>
  )
}

export { ReviewStep }
