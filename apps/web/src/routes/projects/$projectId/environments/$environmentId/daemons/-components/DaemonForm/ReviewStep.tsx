import path from 'path'
import { FormText, ReviewBox, Review } from '@devopness/ui-react'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
import { isDefined } from 'src/utils/type-guards'

import type { DaemonFormData as FormData } from '.'

function ReviewStep() {
  const formValues = useFormValuesV7<FormData>()
  const application = formValues.application
  const applicationName =
    isDefined(application) && application.value !== 'redirect'
      ? application.label
      : ''

  return (
    <>
      <FormText
        title={`Review ${label.daemon} details`}
        subTitle={`Check your ${label.daemon} settings.`}
      />
      <ReviewBox type="default">
        <Review
          content={`Name: ${formValues.name}`}
          icon={resourceTypeToIcon['daemon']}
          iconColor={getColor(resourceTypeToColor['daemon'])}
        />
        <Review
          content={`Command: ${formValues.command}`}
          icon="terminal"
          iconColor={getColor('slate.400')}
        />
        <Review
          content={`Run as: ${formValues.run_as_user?.label}`}
          icon="user"
          iconColor={getColor('slate.400')}
        />
        <Review
          content={`Processes: ${formValues.process_count}`}
          icon="treeView"
          iconColor={getColor('slate.400')}
        />
        <Review
          content={`Working directory: ${path.join(applicationName, formValues.working_directory ?? '')}`}
          icon="folder"
          iconColor={getColor('slate.400')}
        />
      </ReviewBox>
    </>
  )
}

export { ReviewStep }
