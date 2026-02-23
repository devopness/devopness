import React, { useMemo, useState } from 'react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@reach/router'
import camelCase from 'lodash/camelCase'
import startCase from 'lodash/startCase'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { ResourceType } from 'src/constants/resourceTypes'
import {
  ALLOWED_TARGET_RESOURCE_TYPES,
  MAX_RESOURCES_PER_PAGE,
  resourceTypeHumanReadable,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import type { Icon } from 'src/helpers/iconLoader'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import type { Operation } from 'src/hooks/useUserPermissions'
import { BannerNotFoundContent as BannerNotFound } from 'src/router/templates/BannerNotFound'
import { usePipelinesByResource } from 'src/services/hooks/pipelinesByResource'
import { useRepositoryByApplication } from 'src/services/hooks/repositoryByApplication'
import { useResourceActions } from 'src/services/hooks/resourceActions'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import { useServers } from 'src/services/hooks/servers'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import type { KebabCase, SnakeCase } from 'src/utils/type-guards'
import {
  isDefined,
  isObjectKeyValidator,
  isValidAction,
} from 'src/utils/type-guards'

import { RunStep } from './RunStep'
import { SourceStep } from './SourceStep'
import type { SourceStepFormData } from './SourceStep'
import { TargetStep } from './TargetStep'
import type { TargetStepFormData } from './TargetStep'
import type { PipelineOptionData } from './utils'
import { findLastDeployedRef, formatPipelineToFormOption } from './utils'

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

type RunPipelineFormData = SourceStepFormData & TargetStepFormData

type FormStepsData<T extends {}> = StepperDataProps<T>[]

function RunPipeline() {
  const { projectId, environmentId, resourceId, subResourceId, ...params } =
    useParams<RunPipelinePageProps>()
  const operationName = params.operationName ?? 'deploy'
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
  const pipelineResourceTypePlural =
    params.subResourceType ?? params.resourceType
  const hasSubResource = params.subResourceType
  const environmentUrl = joinPaths([
    '/',
    'projects',
    projectId as ':projectId',
    'environments',
    environmentId as ':environmentId',
  ])
  const resourceDetailsUrl = hasSubResource
    ? joinPaths([
        environmentUrl,
        params.resourceType as ':resourceType',
        resourceId as ':resourceId',
        pipelineResourceTypePlural as ':subResourceType',
        pipelineResourceId as ':subResourceId',
      ])
    : joinPaths([
        environmentUrl,
        pipelineResourceTypePlural as ':subResourceType',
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
  const isApplication = pipelineResourceTypePlural === 'applications'
  const { data: resourceTypeStatic, isLoading: isLoadingStaticResourceType } =
    useStaticResourceType(pipelineResourceTypePlural)
  const pipelineOperation =
    isDefined(selectedPipeline) && selectedPipeline !== 'add-pipeline'
      ? selectedPipeline.operation
      : operationName.replaceAll('-', '_')
  const operationStatic = resourceTypeStatic?.supported_operations?.find(
    ({ operation }) => operation === pipelineOperation
  )
  const deployVariable = operationStatic?.pipeline_settings?.variables?.find(
    ({ name }) => name === 'source_ref'
  )
  const resources = useResource({
    resourceId: int(pipelineResourceId),
    resourceTypePlural: pipelineResourceTypePlural,
  })
  const { data: resourceData, isLoading: isLoadingResourceData } =
    isDefined(pipelineResourceTypePlural) &&
    isObjectKeyValidator(resources)(pipelineResourceTypePlural)
      ? resources[pipelineResourceTypePlural]
      : {
          data: undefined,
          isLoading: false,
        }
  const lastLiveDeploymentActionData =
    isDefined(resourceData) && 'last_deployments' in resourceData
      ? resourceData.last_deployments.live?.action_data
      : undefined
  const lastDeployedCommit = lastLiveDeploymentActionData?.commit
  const { data: repository, isLoading: isLoadingRepository } =
    useRepositoryByApplication(
      isApplication && deployVariable ? int(pipelineResourceId) : undefined,
      null,
      {
        onSuccess: ({ data: repository }) => {
          const formValues = useFormMethods.getValues()

          // Skip if user has already selected a source_ref
          // to avoid rewritting user input
          if (isDefined(formValues.source_ref)) return

          const lastDeployment =
            lastLiveDeploymentActionData?.deployment ??
            ({
              source_ref: 'main',
              source_type: 'branch',
            } as NonNullable<typeof lastLiveDeploymentActionData>['deployment'])

          const lastDeployedRef = findLastDeployedRef({
            repository,
            lastDeployment,
            defaultBranch:
              isDefined(resourceData) && 'default_branch' in resourceData
                ? resourceData.default_branch
                : 'main',
          })

          // Skip if user selected a source_type different from last deployment
          if (formValues.source_type?.value !== lastDeployment.source_type)
            return

          // Set the source type in the form
          useFormMethods.setValue('source_type', {
            label: startCase(lastDeployment.source_type),
            value: lastDeployment.source_type,
          })

          // Skip if last deployed reference is not found or last deployment is a commit
          if (
            !isDefined(lastDeployedRef) ||
            lastDeployment.source_type === 'commit'
          )
            return

          // Set the source reference in the form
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
    isSubmitting: isSubmittingPipelineAction,
    addPipelineAction,
  } = usePipelinesByResource({
    resourceType: pipelineResourceTypePlural,
    resourceId: int(pipelineResourceId),
    options: {
      onSuccess: ({ data }) => {
        if (isDefined(useFormMethods.getValues().pipeline)) return

        type OperationNameRouteParam = KebabCase<Operation>

        const operationNameSnakeCase = operationName.replaceAll(
          '-',
          '_'
        ) as SnakeCase<OperationNameRouteParam>

        const defaultPipeline = data.find(
          ({ operation }) => operation === operationNameSnakeCase
        )

        if (!isDefined(defaultPipeline)) return

        useFormMethods.reset({
          pipeline: formatPipelineToFormOption(defaultPipeline),
        })
      },
    },
  })
  const {
    create: handleResourceAction,
    isMutating: isSubmittingResourceAction,
  } = useResourceActions({
    environmentId: int(environmentId),
    resourceId: int(pipelineResourceId),
    resourceTypePlural: pipelineResourceTypePlural,
  })

  const onFormSubmit: SubmitHandler<RunPipelineFormData> = ({
    pipeline,
    source_ref,
    source_type,
    targets,
  }) => {
    if (targets?.some(({ value }) => value === 'add-server')) return
    if (pipeline?.value === 'add-pipeline') return

    const submitHandler = isDefined(pipeline?.value)
      ? addPipelineAction
      : handleResourceAction

    const isValidTarget = (value: unknown): value is number =>
      typeof value === 'number'

    const validTargetIds =
      targets
        ?.map(({ value }) => (value !== 'add-server' ? value.id : undefined))
        .filter(isValidTarget) ?? undefined

    submitHandler(
      {
        id: pipeline?.value.id,
        operation: operationName,
        source_ref:
          typeof source_ref === 'string'
            ? source_ref
            : isDefined(source_ref)
              ? source_ref.value.name
              : undefined,
        source_type: isDefined(source_type)
          ? (source_type.value satisfies `${SdkModels.SourceType}` as SdkModels.SourceType)
          : undefined,
        servers: validTargetIds,
      },
      ({ data, actionId }) => {
        triggerNotification({
          resourceType: (data
            ? data.resource.type
            : pipelineResourceTypePlural) as ResourceType,
          operation: (data
            ? data.type_human_readable
            : operationName) as Parameters<
            typeof triggerNotification
          >[0]['operation'],
          isPipeline: true,
        })

        if (isValidAction(actionId)) {
          // Use window.location.href for legacy route navigation to ensure proper page transition
          // TODO: After migrating actions routes to TanStack Router, use navigate() instead
          window.location.href = joinPaths([
            '/',
            'actions',
            String(actionId) as ':actionId',
          ])
        }
      },
      (error) => {
        setErrorData(error)
      }
    )
  }

  const onFormCancel = () => {
    navigate(resourceDetailsUrl)
  }

  const isOperationUserManaged =
    !!operationStatic?.pipeline_settings?.is_user_managed
  const operationPipelines = resourcePipelines.filter(
    ({ operation }) => operation === operationName
  )
  const hasMultiplePipelines = operationPipelines.length > 1
  const shouldShowSourceFields = isDefined(deployVariable)
  const shouldShowSourceStep =
    hasMultiplePipelines || isOperationUserManaged || shouldShowSourceFields

  const pipelineResourceTypeSingular = isDefined(pipelineResourceTypePlural)
    ? camelCase(formatTextToSingular(pipelineResourceTypePlural))
    : undefined
  const resourceTypeHumanReadableLabel =
    isDefined(pipelineResourceTypeSingular) &&
    isObjectKeyValidator(resourceTypeHumanReadable)(
      pipelineResourceTypeSingular
    )
      ? resourceTypeHumanReadable[pipelineResourceTypeSingular]
      : 'Resource'
  const operationHumanReadableLabel = startCase(
    operationName.replaceAll('-', ' ')
  )
  const formSharedTitle = `${operationHumanReadableLabel} ${resourceTypeHumanReadableLabel}`

  const canHaveTargetServers =
    isDefined(resourceTypeStatic) &&
    resourceTypeStatic.can_be_child_of.some(({ resource_type }) =>
      ALLOWED_TARGET_RESOURCE_TYPES.includes(resource_type)
    )
  const shouldShowTargetsStep = canHaveTargetServers
  const { data: servers, isLoading: isLoadingServers } = useServers({
    environmentId: shouldShowTargetsStep ? int(environmentId) : undefined,
    perPage: MAX_RESOURCES_PER_PAGE,
  })
  const { data: resourceLinks, isLoading: isLoadingResourceLinks } =
    useResourceLinksByLinkType({
      resourceType: pipelineResourceTypePlural,
      resourceId: shouldShowTargetsStep ? int(pipelineResourceId) : undefined,
      linkType: 'parent',
      page: 1,
    })
  const defaultTargets = useMemo(
    () =>
      resourceLinks?.filter(({ resource_type }) =>
        ALLOWED_TARGET_RESOURCE_TYPES.includes(resource_type)
      ),
    [
      resourceLinks,
    ]
  )

  const formSteps = [
    shouldShowSourceStep
      ? {
          label: 'Source',
          component: (
            <SourceStep
              formTitlePrefix={formSharedTitle}
              pipelines={resourcePipelines}
              branches={repository?.branches}
              tags={repository?.tags}
              showSourceFields={shouldShowSourceFields}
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
          ] as const,
        }
      : undefined,
    shouldShowTargetsStep
      ? {
          label: 'Servers',
          component: (
            <TargetStep
              defaultTargets={defaultTargets}
              environmentUrl={environmentUrl}
              formTitlePrefix={formSharedTitle}
              servers={servers}
            />
          ),
          validateFields: [
            'targets',
          ],
        }
      : undefined,
    {
      label: 'Run',
      component: (
        <RunStep
          environmentUrl={environmentUrl}
          formTitlePrefix={formSharedTitle}
          lastDeployedCommit={lastDeployedCommit}
          operationName={operationName}
          resourceName={getResourceName(resourceData) ?? 'Resource'}
          resourceTypePlural={pipelineResourceTypePlural}
        />
      ),
      validateFields: [],
    },
  ].filter(isDefined) satisfies FormStepsData<RunPipelineFormData>

  const isLoading =
    isLoadingStaticResourceType ||
    isLoadingResourcePipelines ||
    (shouldShowTargetsStep && isLoadingResourceLinks) ||
    (shouldShowTargetsStep && isLoadingServers)

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const isSupportedOperation = isDefined(operationStatic)

  if (!isSupportedOperation) {
    return <BannerNotFound timestamp={new Date()} />
  }

  const isSubmitting = isSubmittingPipelineAction || isSubmittingResourceAction

  return (
    <Container noTopMargin>
      <FormProvider<RunPipelineFormData> {...useFormMethods}>
        <Steppers<RunPipelineFormData>
          useFormMethods={useFormMethods}
          steppersData={formSteps}
          onSubmit={onFormSubmit}
          onCancel={onFormCancel}
          submitting={isSubmitting}
          error={errorData}
          confirmButton={{
            backgroundColor: '',
            value: operationHumanReadableLabel,
            borderColor: '',
          }}
        />
      </FormProvider>
    </Container>
  )
}

export {
  findLastDeployedRef,
  formatPipelineToFormOption,
  getOperationSubtitle,
  getOperationWarning,
} from './utils'
export type { OperationWarning, PipelineOptionData } from './utils'
export { RunPipeline }
export type { RunPipelineFormData }
