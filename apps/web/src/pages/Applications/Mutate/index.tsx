import React from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { Redirect } from '@reach/router'
import path from 'path'

import type { BuildAndDeployFormData } from './BuildAndDeployStep'
import { BuildAndDeployStep } from './BuildAndDeployStep'
import type { RepositoryStepFormData } from './RepositoryStep'
import { RepositoryStep } from './RepositoryStep'
import type { StackStepFormData } from './StackStep'
import { StackStep } from './StackStep'
import type { StructureStepFormData } from './StructureStep'
import { StructureStep } from './StructureStep'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'

type MutateApplicationFormData = RepositoryStepFormData &
  StackStepFormData &
  StructureStepFormData &
  BuildAndDeployFormData

interface MutateApplicationFormProps {
  application?: SdkModels.Application
  submitForm: SubmitHandler<MutateApplicationFormData>
  isLoading?: boolean
  isSubmitting: boolean
  formError: SdkExceptions.ErrorResponseData | null | undefined
  /** This method is used to cancel the form */
  onCancel: () => void
  permission: Permission
}

function MutateApplicationForm({
  application,
  submitForm,
  isLoading: isLoadingProps,
  isSubmitting,
  formError,
  onCancel,
  permission,
}: MutateApplicationFormProps) {
  const applicationDetailsPath = path.join(location.pathname, '..')

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()

  const useFormMethods = useForm<MutateApplicationFormData>({
    defaultValues: {
      run_type: {
        label: 'No',
        value: false,
      },
    },
    mode: 'onBlur',
  })

  const steppers: StepperDataProps<MutateApplicationFormData>[] = [
    {
      label: 'Repository',
      component: <RepositoryStep application={application} />,
      validateFields: [
        'source_provider',
        // TODO: TL;DR keep this commented, because validateFields re-runs validations and repository validation is slow
        //
        // while running validations, validateFields blocks the user navigation to next step without visual feedback,
        // seeming like the form froze; and since repository validation now fetches data from API, its costly to
        // validate twice or more (depending on how many times the user clicks the step's next button).
        //
        // Steppers component can be updated to fetch validation errors from formContext,
        // and avoid re-running costly validations or, at least, updated to:
        //
        // 1. loading spinner on next button
        // 2. disable next button while revalidating data
        //
        // Until resolved, its recommended to keep this commented
        //
        // 'repository',
        'application_type',
        'domain_name',
        'name',
      ],
    },
    {
      label: 'Stack',
      component: <StackStep application={application} />,
      validateFields: [
        'programming_language',
        'engine_version',
        'install_dependencies',
      ],
    },
    {
      label: 'Structure',
      component: <StructureStep application={application} />,
      validateFields: [
        'root_directory',
        'public_directory',
      ],
    },
    {
      label: 'Build and deploy',
      component: <BuildAndDeployStep application={application} />,
      validateFields: [
        'run_type',
        'entrypoint',
        'listening_address',
      ],
    },
  ]

  const isLoading = isLoadingProps || isLoadingUserPermissions

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  if (!isUserAllowedTo(permission)) {
    return (
      <Redirect
        noThrow
        replace
        to={applicationDetailsPath}
      />
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider<MutateApplicationFormData> {...useFormMethods}>
        <Steppers<MutateApplicationFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={submitForm}
          onCancel={onCancel}
          submitting={isSubmitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export type { MutateApplicationFormData }
export { MutateApplicationForm }
