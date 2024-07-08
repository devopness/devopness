import React from 'react'

import path from 'path'

import type { MutateDaemonFormData as FormData } from '.'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import {
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
  resourceTypeHumanReadable as label,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

function ReviewStep() {
  const formValues = useFormValues<FormData>()
  const application = formValues.application
  const applicationName =
    isDefined(application) && application.value !== 'redirect'
      ? application.label
      : ''

  return (
    <>
      <Text
        title={`Review ${label.daemon} details`}
        subTitle={`Check your ${label.daemon} settings.`}
      />
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Name: ${formValues.name}`}
          icon={resourceTypeToIcon['daemon']}
          iconColor={getColor(resourceTypeToColor['daemon'])}
        />
        <ReviewContentComponent
          content={`Command: ${formValues.command}`}
          icon="terminal"
          iconColor={getColor('tailwind.slate.400')}
        />
        <ReviewContentComponent
          content={`Run as: ${formValues.run_as_user?.label}`}
          icon="user"
          iconColor={getColor('tailwind.slate.400')}
        />
        <ReviewContentComponent
          content={`Processes: ${formValues.process_count}`}
          icon="treeView"
          iconColor={getColor('tailwind.slate.400')}
        />
        <ReviewContentComponent
          content={`Working directory: ${path.join(applicationName, formValues.working_directory ?? '')}`}
          icon="folder"
          iconColor={getColor('tailwind.slate.400')}
        />
      </ReviewBoxComponent>
    </>
  )
}

export { ReviewStep }
