import React, { useState } from 'react'
import type { SubmitHandler, UnpackNestedValue } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useStaticPermissions } from '@hooks/static'
import { Redirect, useParams } from '@reach/router'
import { isEmpty } from 'lodash'
import queryString from 'query-string'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import type { PermissionsStepFormData } from './PermissionsStep'
import { PermissionsStep } from './PermissionsStep'
import { ReviewStep } from './ReviewStep'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { ResourceType } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'
import useLocation from 'src/hooks/useLocation'
import type { Permission } from 'src/hooks/useUserPermissions'
import useRole from 'src/services/hooks/role'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type FormData = DetailsStepFormData & PermissionsStepFormData

type MutateRoleRouteParams = Pick<RouteParams, 'projectId' | 'roleId'>

function MutateRole() {
  const params = useParams<MutateRoleRouteParams>()
  const { projectId, roleId } = {
    projectId: int(params.projectId),
    roleId: int(params.roleId),
  }
  const isEditRoute = isDefined(params.roleId)
  const { navigate } = useLocation()
  const { triggerNotification } = useNotifications()
  const useFormMethods = useForm<FormData>({
    defaultValues: {
      name: undefined,
      description: undefined,
    },
    mode: 'onBlur',
  })
  const { data: staticPermissions, isLoading: isLoadingPermissions } =
    useStaticPermissions()
  const {
    create,
    update,
    data: role,
    isLoading: isLoadingRole,
    isMutating,
  } = useRole(!isLoadingPermissions ? int(roleId) : undefined)

  if (isDefined(role) && isEmpty(useFormMethods.getValues().permissions)) {
    const permissions = role.permissions.reduce(
      (permissionsPerResourceType, permission) => {
        const [
          resourceType,
          operation,
        ] = permission.split(':')

        return {
          ...permissionsPerResourceType,
          [resourceType]: [
            ...new Set([
              ...(permissionsPerResourceType[resourceType] ?? []),
              operation,
            ]),
          ],
        }
      },
      {} as Record<string, string[]>
    )

    const staticOperationMapper = staticPermissions.reduce(
      (operationMapper, { resource_type, human_readable, permissions }) => ({
        ...operationMapper,
        [resource_type]: {
          human_readable,
          permissions,
        },
      }),
      {} as Record<
        ResourceType,
        {
          human_readable: string
          permissions: { human_readable: string; name: string }[]
        }
      >
    )

    const permissionsAsFormValue = (
      Object.keys(permissions) as ResourceType[]
    ).reduce(
      (permissionsObject, resource_type) => ({
        ...permissionsObject,
        [resource_type]: {
          human_readable: staticOperationMapper[resource_type].human_readable,
          operations: permissions[resource_type].map((operation) => ({
            name: operation,
            human_readable:
              staticOperationMapper[resource_type].permissions.find(
                ({ name }) => name === operation
              )?.human_readable ?? operation,
          })),
        },
      }),
      {} as UnpackNestedValue<FormData['permissions']>[number]
    )

    useFormMethods.setValue('permissions', permissionsAsFormValue)
  }

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { data: isProjectOwner, isLoading: isLoadingProjectOwner } =
    useIsProjectOwner()
  const isLoading =
    isLoadingPermissions ||
    isLoadingProjectOwner ||
    (isEditRoute && isLoadingRole)
  const isRolePredefined = isDefined(role) && role.is_predefined
  const shouldRedirectUser = !isLoading && (isRolePredefined || !isProjectOwner)

  const searchParams = queryString.parse(location.search)

  const pathToRedirect = joinPaths([
    location.pathname as `/projects/:projectId/roles/${'add' | ':roleId/edit'}`,
    '../',
  ])

  const submitForm: SubmitHandler<FormData> = ({
    name,
    description,
    permissions: selectedPermissions,
  }) => {
    const permissions = (
      Object.keys(selectedPermissions) as (keyof typeof selectedPermissions)[]
    ).reduce(
      (fullPermissionList, resourceType) => [
        ...fullPermissionList,
        ...selectedPermissions[resourceType].operations.map(
          ({ name }) => `${resourceType}:${name}` as Permission
        ),
      ],
      [] as Permission[]
    ) satisfies Permission[]

    const mutateHandler = isEditRoute ? update : create

    mutateHandler(
      {
        id: int(roleId),
        projectId: int(projectId),
        name,
        permissions,
        description: description?.length ? description : undefined,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'role',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (searchParams.returnPage) {
          window.history.back()
          return
        }

        if (isDefined(data?.id)) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:projectId/roles/add',
              '../',
              String(data.id) as ':roleId',
            ])
          )
          return
        }

        navigate(pathToRedirect)
      },
      (error) => {
        if (error?.errors) {
          const parsedError = parseApiError(error)
          setFormError({
            message: parsedError.formError.apiMessage,
            errors: error.errors,
          })
        } else {
          setFormError({
            message: String(error),
          })
        }
      }
    )
  }

  if (shouldRedirectUser) {
    return (
      <Redirect
        noThrow
        to={
          isProjectOwner
            ? joinPaths([
                '/',
                'projects',
                String(projectId) as ':projectId',
                'roles',
                String(roleId) as ':roleId',
              ])
            : joinPaths([
                '/',
                'projects',
                String(projectId) as ':projectId',
                'environments',
              ])
        }
        replace
      />
    )
  }

  if (isLoading) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  const steppers: StepperDataProps<FormData>[] = [
    {
      label: 'Details',
      component: <DetailsStep role={role} />,
      validateFields: [
        'name',
        'description',
      ],
    },
    {
      label: 'Permissions',
      component: (
        <PermissionsStep
          isEditRoute={isEditRoute}
          permissions={staticPermissions}
        />
      ),
      validateFields: [
        'permissions',
      ],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const onCancel = () =>
    searchParams.returnPage ? window.history.back() : navigate(pathToRedirect)

  return (
    <>
      <Container noTopMargin>
        <FormProvider<FormData> {...useFormMethods}>
          <Steppers<FormData>
            useFormMethods={useFormMethods}
            steppersData={steppers}
            onSubmit={submitForm}
            error={formError}
            submitting={isMutating}
            onCancel={onCancel}
          />
        </FormProvider>
      </Container>
    </>
  )
}

export type { FormData }
export { MutateRole }
