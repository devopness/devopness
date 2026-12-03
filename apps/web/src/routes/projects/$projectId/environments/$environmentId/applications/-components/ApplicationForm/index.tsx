import { useMemo, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import {
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form-v7'
import { FormProvider, useForm, useWatch } from 'react-hook-form-v7'
import { useNotifications } from 'src/hooks/notification'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import useApplication from 'src/services/hooks/application'
import { useProject } from 'src/services/hooks/project'
import { useStaticApplications } from '@hooks/static'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import type { BuildAndDeployFormData } from './BuildAndDeployStep'
import { BuildAndDeployStep } from './BuildAndDeployStep'
import type { RepositoryStepFormData } from './RepositoryStep'
import { RepositoryStep } from './RepositoryStep'
import {
  buildTemplateInputValidationFields,
  findTemplateById,
} from './templateInputs'
import { parseStackSelectionValue } from './stackSelection'
import type { StackStepFormData } from './StackStep'
import { StackStep } from './StackStep'
import type { SourceStepFormData } from './SourceStep'
import { SourceStep } from './SourceStep'
import { TemplateConfigureStep } from './TemplateConfigureStep'
import { useApplyApplicationTemplate } from 'src/services/hooks/applications/applyTemplate'
import {
  buildTemplateApplicationSubmitPayload,
  type TemplateConfigureSubmitFormData,
} from './applicationSubmit'
import { readTemplateDraft } from './templateDraft'

type MutateApplicationFormData = SourceStepFormData &
  RepositoryStepFormData &
  StackStepFormData &
  BuildAndDeployFormData &
  TemplateConfigureSubmitFormData

interface ApplicationFormProps {
  projectId: number
  environmentId: number
  applicationId?: number
  mode: 'add' | 'edit'
}

function ApplicationForm({
  projectId,
  environmentId,
  applicationId,
  mode,
}: ApplicationFormProps) {
  const urlSearchParams = new URLSearchParams(window.location.search)
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const isEditRoute = mode === 'edit'
  const navigate = useNavigate()
  const pathToRedirect = isEditRoute
    ? `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`
    : `/projects/${projectId}/environments/${environmentId}/applications`

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const { triggerNotification } = useNotifications()
  const {
    data: application,
    create,
    update,
    isLoading: isLoadingApplication,
    isSubmitting,
  } = useApplication(applicationId)
  const { data: project } = useProject(projectId)
  const { data: staticApplications } = useStaticApplications()
  const { apply: applyTemplate, isApplying } = useApplyApplicationTemplate()

  const templateDraft = !isEditRoute ? readTemplateDraft() : undefined

  const useFormMethods = useForm<MutateApplicationFormData>({
    mode: 'onBlur',
    defaultValues: {
      setup_mode: 'template',
      ...templateDraft,
    },
  })

  const setupMode =
    (useWatch({
      control: useFormMethods.control,
      name: 'setup_mode',
    }) as string | undefined) ?? 'template'

  const selectedTemplateId = useWatch({
    control: useFormMethods.control,
    name: 'template_id',
  }) as string | undefined

  const selectedTemplate = findTemplateById(
    staticApplications?.templates,
    selectedTemplateId
  )
  const initialStep = isDefined(templateDraft) ? 1 : 0

  const isTemplateFlow = !isEditRoute && setupMode === 'template'
  const templateValidationFields = selectedTemplate
    ? buildTemplateInputValidationFields(selectedTemplate.manifest)
    : []

  /**
   * Submit the template flow once the gallery selection and configure inputs are ready.
   */
  const handleTemplateSubmit: SubmitHandler<MutateApplicationFormData> = (
    formData
  ) => {
    const selectedTemplateId =
      formData.template_id ?? useFormMethods.getValues('template_id')
    const selectedTemplate = findTemplateById(
      staticApplications?.templates,
      selectedTemplateId
    )

    if (!isDefined(selectedTemplate)) {
      useFormMethods.setError('template_id', {
        type: 'manual',
        message: 'Select a template.',
      })
      return
    }

    const payload = buildTemplateApplicationSubmitPayload({
      template: selectedTemplate,
      formData,
    })

    if (!isDefined(payload)) {
      useFormMethods.setError('credential_id', {
        type: 'manual',
        message: 'Select a credential.',
      })
      return
    }

    applyTemplate(
      {
        environmentId,
        templateId: payload.templateId,
        templateInputs: payload.templateInputs,
      },
      (response) => {
        triggerNotification({
          resourceType: 'application',
          operation: 'add',
        })

        if (isDefined(response.data?.id)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/applications/${response.data.id}/deploy`,
          } as any)
          return
        }

        navigate({ to: pathToRedirect } as any)
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  /**
   * Submit the custom application flow used for Git-backed apps.
   */
  const handleCustomApplicationSubmit: SubmitHandler<
    MutateApplicationFormData
  > = (formData) => {
    if (typeof formData?.credential_id?.value !== 'number') {
      useFormMethods.setError('credential_id', {
        type: 'manual',
        message: 'Select a credential.',
      })
      return
    }

    if (!isDefined(formData.repository)) {
      useFormMethods.setError('repository', {
        type: 'manual',
        message: 'Select a repository.',
      })
      return
    }

    if (!isDefined(formData.engine_version)) {
      useFormMethods.setError('engine_version', {
        type: 'manual',
        message: 'Select an engine version.',
      })
      return
    }

    const mutate = isEditRoute ? update : create
    const selectedStack = parseStackSelectionValue(formData.stack_selection)
    const programmingLanguage = selectedStack?.programmingLanguage
    const framework = selectedStack?.framework

    if (!programmingLanguage || !framework) return

    const payload = {
      environmentId,
      ...(isEditRoute && applicationId ? { id: applicationId } : {}),
      name: formData.name,
      credential_id: formData.credential_id.value,
      repository: formData.repository.value,
      programming_language: programmingLanguage,
      framework,
      engine_version: formData.engine_version.value,
      install_dependencies_command: formData.install_dependencies_command,
      build_command: formData.build_command,
      default_branch: application?.default_branch ?? 'main',
      deployments_keep: application?.deployments_keep ?? 1,
      root_directory: formData.root_directory ?? application?.root_directory,
      linked_resources:
        isDefined(linkedResourceType) && isDefined(linkedResourceId)
          ? [
              {
                resource_type: linkedResourceType,
                resource_id: linkedResourceId,
              },
            ]
          : undefined,
    }

    mutate(
      payload as any,
      ({ data }) => {
        triggerNotification({
          resourceType: 'application',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/${linkedResourceType}s/${linkedResourceId}#applications`,
          } as any)
          return
        }

        if (isDefined(data?.id)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/applications/${data.id}`,
          } as any)
          return
        }

        navigate({ to: pathToRedirect } as any)
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const submitForm: SubmitHandler<MutateApplicationFormData> = (formData) =>
    isTemplateFlow
      ? handleTemplateSubmit(formData)
      : handleCustomApplicationSubmit(formData)

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions({
      environmentId,
    })

  const addCustomSteppers = useMemo<StepperDataProps[]>(
    () => [
      {
        label: 'Source',
        component: (
          <SourceStep
            projectId={projectId}
            environmentId={environmentId}
            organizationSlug={project?.organization?.url_slug}
          />
        ),
        validateFields: [
          'setup_mode',
          'credential_provider',
          'credential_id',
          'repository',
          'name',
        ],
      },
      {
        label: 'Stack',
        component: <StackStep application={application} />,
        validateFields: ['stack_selection'],
      },
      {
        label: 'Build and deploy',
        component: <BuildAndDeployStep application={application} />,
        validateFields: [
          'engine_version',
          'build_command',
          'install_dependencies_command',
        ],
      },
    ],
    [application, environmentId, project?.organization?.url_slug, projectId]
  )

  const templateSteppers = useMemo<StepperDataProps[]>(
    () => [
      {
        label: 'Source',
        component: (
          <SourceStep
            projectId={projectId}
            environmentId={environmentId}
            organizationSlug={project?.organization?.url_slug}
          />
        ),
        validateFields: ['setup_mode', 'template_id'],
      },
      {
        label: 'Configure',
        component: selectedTemplate ? (
          <TemplateConfigureStep
            key={selectedTemplate.id}
            template={selectedTemplate}
            projectId={projectId}
            environmentId={environmentId}
            organizationSlug={project?.organization?.url_slug}
          />
        ) : (
          <FormLoading />
        ),
        validateFields: templateValidationFields,
      },
    ],
    [
      application,
      environmentId,
      project?.organization?.url_slug,
      projectId,
      selectedTemplate,
      templateValidationFields,
    ]
  )

  const editSteppers = useMemo<StepperDataProps[]>(
    () => [
      {
        label: 'Stack',
        component: <StackStep application={application} />,
        validateFields: ['stack_selection'],
      },
      {
        label: 'Repository',
        component: (
          <RepositoryStep
            application={application}
            projectId={projectId}
            environmentId={environmentId}
            organizationSlug={project?.organization?.url_slug}
          />
        ),
        validateFields: [
          'credential_provider',
          'credential_id',
          'repository',
          'name',
        ],
      },
      {
        label: 'Build and deploy',
        component: <BuildAndDeployStep application={application} />,
        validateFields: [
          'engine_version',
          'build_command',
          'install_dependencies_command',
        ],
      },
    ],
    [application, environmentId, project?.organization?.url_slug, projectId]
  )

  const activeSteppers = useMemo(() => {
    if (isEditRoute) return editSteppers
    return isTemplateFlow ? templateSteppers : addCustomSteppers
  }, [
    addCustomSteppers,
    editSteppers,
    isEditRoute,
    isTemplateFlow,
    templateSteppers,
  ])

  const isLoading =
    (isEditRoute && isLoadingApplication) || isLoadingUserPermissions

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const mutatePermission = `application:${
    isEditRoute ? 'update' : 'create'
  }` as const satisfies Permission

  if (!isUserAllowedTo(mutatePermission)) {
    return (
      <Redirect
        to={pathToRedirect}
        replace
      />
    )
  }

  const onCancel = () => navigate({ to: pathToRedirect } as any)

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<MutateApplicationFormData> {...useFormMethods}>
        <MultiStepForm<MutateApplicationFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={activeSteppers}
          onSubmit={submitForm}
          onCancel={onCancel}
          submitting={isSubmitting || isApplying}
          error={formError}
          disabledConfirm={isTemplateFlow && !isDefined(selectedTemplate)}
          initialStep={initialStep}
        />
      </FormProvider>
    </Container>
  )
}

export { ApplicationForm }
