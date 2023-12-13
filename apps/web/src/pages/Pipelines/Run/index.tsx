import React, { useMemo, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { WindowLocation, NavigateFn } from '@reach/router'
import { useLocation } from '@reach/router'
import path from 'path'

import { PrepareStep } from './PrepareStep'
import type { PrepareStepFormData } from './PrepareStep'
import type { RunStepFormData } from './RunStep'
import { RunStep } from './RunStep'
import type { PipelineOptionData } from './utils'
import { formatPipelineToFormOption } from './utils'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import {
  ResourceTypes,
  PIPELINE_RESOURCE_TYPES,
} from 'src/constants/resourceTypes'
import type { PipelineResourceTypes } from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import usePagination from 'src/hooks/usePagination'
import { useResource } from 'src/hooks/useResource'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'
import { useRepositoryByApplication } from 'src/services/hooks/repositoryByApplication'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

type RunPipelinePageProps = {
  projectId: string
  environmentId: string
  resourceId: string
  resourceType: keyof PipelineResourceTypes
  subResourceId?: string
  subResourceType?: 'ssl-certificates'
  navigate: NavigateFn
}

type RunPipelineFormData = PrepareStepFormData & RunStepFormData

type FormStepsData<T extends {}> = StepperDataProps<T>[]

function RunPipeline({
  navigate,
  projectId,
  environmentId,
  resourceId,
  resourceType,
  subResourceId,
  subResourceType,
}: RunPipelinePageProps) {
  const location = useLocation() as WindowLocation<{
    pipeline?: string
  }>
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
    ? path.join(
        '/',
        'projects',
        projectId,
        'environments',
        environmentId,
        resourceType,
        resourceId,
        pipelineResourceType,
        pipelineResourceId
      )
    : path.join(
        '/',
        'projects',
        projectId,
        'environments',
        environmentId,
        pipelineResourceType,
        pipelineResourceId
      )
  const selectedOperation = (
    useFormMethods.watch('pipeline') as
      | RunPipelineFormData['pipeline']
      | undefined
  )?.value.operation
  const [
    errorData,
    setErrorData,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const isApplication = pipelineResourceType === ResourceTypes.applications
  const { currentPage } = usePagination()
  const { data: resourceTypeStatic, isLoading: isLoadingStaticResourceType } =
    useStaticResourceType(
      PIPELINE_RESOURCE_TYPES[pipelineResourceType] as SdkModels.ResourceType
    )
  const operationStatic = resourceTypeStatic?.supported_operations?.find(
    ({ operation }) => operation === selectedOperation
  )
  const deployVariable = operationStatic?.pipeline_settings?.variables?.find(
    ({ name }) => name === 'source_ref'
  )
  const resources = useResource({
    resourceId: int(pipelineResourceId),
    resourceType: pipelineResourceType,
  })
  const { data: resourceData, isLoading: isLoadingResourceData } =
    resources[pipelineResourceType]
  const lastDeployment =
    isDefined(resourceData) && 'last_deployments' in resourceData
      ? resourceData.last_deployments.live?.action_data?.deployment
      : undefined
  const { data: repository, isLoading: isLoadingRepository } =
    useRepositoryByApplication(
      isApplication && deployVariable ? int(pipelineResourceId) : undefined,
      currentPage,
      {
        onSuccess: ({ data: repository }) => {
          if (!isDefined(lastDeployment)) return

          const lastDeployedRef =
            repository.branches.find(
              (branch) => branch.name === lastDeployment.source_ref
            ) ||
            repository.tags.find(
              (tag) => tag.name === lastDeployment.source_ref
            )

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
            iconNameLabel: lastDeployment.source_type satisfies IconType,
            value: lastDeployedRef,
            labelDescription: `(${commit.hash.slice(0, 8)}) ${commit.message}`,
            iconNameLabelDescription: (lastDeployment.source_type === 'branch'
              ? 'commit'
              : '') satisfies IconType,
          })
        },
        onError: (error) => {
          useFormMethods.setError('source_ref', {
            type: 'manual',
            message: error.message,
          })
        },
        revalidateIfStale: false,
        revalidateOnFocus: false,
        revalidateOnReconnect: false,
      }
    )
  const lastCommit = useMemo(
    () =>
      isDefined(lastDeployment) && isDefined(repository)
        ? repository.branches.find(
            (branch) => branch.name === lastDeployment.source_ref
          ) ||
          repository.tags.find((tag) => tag.name === lastDeployment.source_ref)
        : undefined,
    [
      repository,
      lastDeployment,
    ]
  )?.commit

  const {
    data: resourcePipelines,
    isLoading: isLoadingResourcePipelines,
    isCreating,
    addPipelineAction,
  } = usePipelinesByResource(
    pipelineResourceType,
    int(pipelineResourceId),
    currentPage
  )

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
      undefined,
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
          environmentId={environmentId}
          basePath={resourceDetailsPath}
          lastCommit={lastCommit}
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
            value: selectedOperation ?? '',
            borderColor: '',
          }}
        />
      </FormProvider>
    </Container>
  )
}

export * from './utils'
export { RunPipeline }
