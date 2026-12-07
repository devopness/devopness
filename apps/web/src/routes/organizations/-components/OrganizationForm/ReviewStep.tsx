import { Alert, FormText, ReviewBox, Review } from '@devopness/ui-react'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'

import type { FormProps } from './index'

interface ReviewStepProps {
  originalUrlSlug?: string
}

function ReviewStep({ originalUrlSlug }: ReviewStepProps) {
  const formValues = useFormValuesV7<FormProps>()

  const hasUrlSlugChanged =
    originalUrlSlug &&
    formValues.urlSlug?.toLowerCase() !== originalUrlSlug.toLowerCase()

  const iconColor = getColor('slate.400')

  return (
    <>
      <FormText
        title={`Review ${label.organization} details`}
        subTitle={`Check your ${label.organization} settings before saving.`}
      />
      <ReviewBox type="default">
        <Review
          content={`Name: ${formValues.name}`}
          icon={resourceTypeToIcon['organization']}
          iconColor={iconColor}
        />
        <Review
          content={`URL Slug: ${formValues.urlSlug}`}
          icon="link"
          iconColor={iconColor}
        />
      </ReviewBox>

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
