import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@reach/router'

import { PrepareStep } from './PrepareStep'
import type { PrepareStepFormData } from './PrepareStep'
import type { RunStepFormData } from './RunStep'
import { RunStep } from './RunStep'
import type { PipelineOptionData } from './utils'
import { formatPipelineToFormOption } from './utils'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { ResourceType } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import type { Icon } from 'src/helpers/iconLoader'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useResource } from 'src/hooks/useResource'
import type { Operation } from 'src/hooks/useUserPermissions'
import { usePipelinesByResource } from 'src/services/hooks/pipelinesByResource'
import { useRepositoryByApplication } from 'src/services/hooks/repositoryByApplication'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import type { KebabCase, SnakeCase } from 'src/utils/type-guards'
import {
  isDefined,
  isObjectKeyValidator,
  isValidAction,
} from 'src/utils/type-guards'

type RunPipelinePageProps = Pick<
  RouteParams,
  | 'projectId'
  | 'environmentId'
  | 'resourceType'
  | 'resourceId'
  | 'subResourceType'
  | 'subResourceId'
  | 'operationName'
>

type RunPipelineFormData = PrepareStepFormData & RunStepFormData

type FormStepsData<T extends {}> = StepperDataProps<T>[]

function RunPipeline() {
  const {
    projectId,
    environmentId,
    resourceId,
    resourceType,
    subResourceId,
    subResourceType,
    operationName,
  } = useParams<RunPipelinePageProps>()
  const { triggerNotification } = useNotifications()
  const { location, navigate } = useLocation<{
    pipeline?: string
  }>()
  const pipelineDefaultData: PipelineOptionData =
    location.state?.pipeline && JSON.parse(location.state?.pipeline)
  const formDefaultValues = pipelineDefaultData?.id
    ? {
        pipeline: formatPipelineToFormOption(pipelineDefaultData),
      }
    : undefined
  const useFormMethods = useForm<RunPipelineFormData>({
    mode: 'onBlur',
    defaultValues: formDefaultValues,
  })
  const pipelineResourceId = subResourceId ?? resourceId
  const pipelineResourceType = subResourceType ?? resourceType
  const hasSubResource = subResourceType
  const resourceDetailsPath = hasSubResource
    ? joinPaths([
        '/',
        'projects',
        projectId as ':projectId',
        'environments',
        environmentId as ':environmentId',
        resourceType as ':resourceType',
        resourceId as ':resourceId',
        pipelineResourceType as ':subResourceType',
        pipelineResourceId as ':subResourceId',
      ])
    : joinPaths([
        '/',
        'projects',
        projectId as ':projectId',
        'environments',
        environmentId as ':environmentId',
        pipelineResourceType as ':subResourceType',
        pipelineResourceId as ':subResourceId',
      ])
  const selectedPipeline = (
    useFormMethods.watch('pipeline') as
      | RunPipelineFormData['pipeline']
      | undefined
  )?.value
  const [
    errorData,
    setErrorData,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const [
    isPipelineReadOnly,
    setIsPipelineReadOnly,
  ] = useState(!location.pathname.includes('run-pipeline'))
  const isApplication = pipelineResourceType === 'applications'
  const { currentPage } = usePagination()
  const { data: resourceTypeStatic, isLoading: isLoadingStaticResourceType } =
    useStaticResourceType(pipelineResourceType)
  const operationStatic = resourceTypeStatic?.supported_operations?.find(
    ({ operation }) => operation === selectedPipeline?.operation
  )
  const deployVariable = operationStatic?.pipeline_settings?.variables?.find(
    ({ name }) => name === 'source_ref'
  )
  const resources = useResource({
    resourceId: int(pipelineResourceId),
    resourceTypePlural: pipelineResourceType,
  })
  const { data: resourceData, isLoading: isLoadingResourceData } =
    isDefined(pipelineResourceType) &&
    isObjectKeyValidator(resources)(pipelineResourceType)
      ? resources[pipelineResourceType]
      : { data: undefined, isLoading: false }
  const lastLiveDeploymentActionData =
    isDefined(resourceData) && 'last_deployments' in resourceData
      ? resourceData.last_deployments.live?.action_data
      : undefined
  const lastDeployedCommit = lastLiveDeploymentActionData?.commit
  const { data: repository, isLoading: isLoadingRepository } =
    useRepositoryByApplication(
      isApplication && deployVariable ? int(pipelineResourceId) : undefined,
      currentPage,
      {
        onSuccess: ({ data: repository }) => {
          const formValues = useFormMethods.getValues()

          // If the user has selected a source_ref (e.g: commit hash,
          // main branch, beta tag) ignore last deploy data to avoid
          // rewritting user input
          if (isDefined(formValues.source_ref)) return

          const lastDeployment = lastLiveDeploymentActionData?.deployment
          if (!isDefined(lastDeployment)) return

          const lastDeployedRef =
            repository.branches.find(
              (branch) => branch.name === lastDeployment.source_ref
            ) ||
            repository.tags.find(
              (tag) => tag.name === lastDeployment.source_ref
            )

          // If the user has selected a source_ref different from last deployment
          // ignore last deployment data
          if (formValues.source_type?.value !== lastDeployment.source_type)
            return

          useFormMethods.setValue('source_type', {
            label:
              lastDeployment.source_type[0].toUpperCase() +
              lastDeployment.source_type.slice(1),
            value: lastDeployment.source_type,
          })

          if (
            !isDefined(lastDeployedRef) ||
            lastDeployment.source_type === 'commit'
          )
            return

          const commit =
            lastDeployedRef.commit as SdkModels.RepositoryTagCommit &
              Partial<
                Omit<SdkModels.Commit, keyof SdkModels.RepositoryTagCommit>
              >

          useFormMethods.setValue('source_ref', {
            label: lastDeployedRef.name,
            iconNameLabel: lastDeployment.source_type satisfies Icon,
            value: lastDeployedRef,
            labelDescription: `(${commit.hash.slice(0, 8)}) ${commit.message}`,
            iconNameLabelDescription:
              lastDeployment.source_type === 'branch'
                ? ('commit' satisfies Icon)
                : undefined,
          })
        },
        onError: (error) => {
          useFormMethods.setError('source_ref', {
            type: 'manual',
            message: error.message,
          })
        },
      }
    )

  const {
    data: resourcePipelines,
    isLoading: isLoadingResourcePipelines,
    isSubmitting: isCreating,
    addPipelineAction,
  } = usePipelinesByResource({
    resourceType: pipelineResourceType,
    resourceId: int(pipelineResourceId),
    page: currentPage ?? undefined,
    options: {
      onSuccess: ({ data }) => {
        if (!isDefined(operationName)) return
        if (isDefined(useFormMethods.getValues().pipeline)) return

        type OperationNameRouteParam = KebabCase<Operation>

        const operationNameSnakeCase = operationName.replaceAll(
          '-',
          '_'
        ) as SnakeCase<OperationNameRouteParam>

        const defaultPipeline = data.find(
          ({ operation }) => operation === operationNameSnakeCase
        )

        if (!isDefined(defaultPipeline)) {
          setIsPipelineReadOnly(false)
          useFormMethods.setError('pipeline', {
            message: `pipeline operation "${operationName}" not found`,
            type: 'validate',
          })
          return
        }

        useFormMethods.reset({
          pipeline: formatPipelineToFormOption(defaultPipeline),
        })
      },
    },
  })

  const onFormSubmit: SubmitHandler<RunPipelineFormData> = ({
    pipeline,
    source_ref,
    source_type,
  }) => {
    addPipelineAction(
      pipeline.value.id,
      {
        source_type: isDefined(source_type)
          ? (source_type.value satisfies `${SdkModels.SourceType}` as SdkModels.SourceType)
          : undefined,
        source_ref:
          typeof source_ref === 'string'
            ? source_ref
            : isDefined(source_ref)
              ? source_ref.value.name
              : undefined,
      },
      ({ actionId, data }) => {
        triggerNotification({
          resourceType: data.resource.type as ResourceType,
          operation: data.type_human_readable as Parameters<
            typeof triggerNotification
          >[0]['operation'],
          isPipeline: true,
        })

        navigate(
          isValidAction(actionId)
            ? joinPaths([
                '/',
                'actions',
                String(actionId) as ':actionId',
              ])
            : resourceDetailsPath
        )
      },
      (error) => {
        setErrorData(error)
      }
    )
  }

  const onFormCancel = () => {
    navigate(resourceDetailsPath)
  }

  const formSteps: FormStepsData<RunPipelineFormData> = [
    {
      label: 'Prepare',
      component: (
        <PrepareStep
          isPipelineReadOnly={isPipelineReadOnly}
          pipelines={resourcePipelines}
          branches={repository?.branches}
          tags={repository?.tags}
          showSourceFields={isDefined(deployVariable)}
          loading={{
            pipelines: isLoadingResourcePipelines,
            variables:
              isLoadingStaticResourceType ||
              isLoadingRepository ||
              isLoadingResourceData,
          }}
        />
      ),
      validateFields: [
        'pipeline',
        'source_ref',
      ],
    },
    {
      label: 'Run',
      component: (
        <RunStep
          environmentId={String(environmentId)}
          basePath={resourceDetailsPath}
          lastDeployedCommit={lastDeployedCommit}
        />
      ),
      validateFields: [],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider<RunPipelineFormData> {...useFormMethods}>
        <Steppers<RunPipelineFormData>
          useFormMethods={useFormMethods}
          steppersData={formSteps}
          onSubmit={onFormSubmit}
          onCancel={onFormCancel}
          submitting={isCreating}
          error={errorData}
          confirmButton={{
            backgroundColor: '',
            value: selectedPipeline?.operation_human_readable ?? '',
            borderColor: '',
          }}
          disabledNext={isLoadingResourcePipelines}
        />
      </FormProvider>
    </Container>
  )
}

export * from './utils'
export { RunPipeline }
