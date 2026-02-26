import { useEffect, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useStaticPermissions } from '@hooks/static'
import { useNavigate } from '@tanstack/react-router'
import { isEmpty } from 'lodash'
import queryString from 'query-string'
import type { SubmitHandler, UnpackNestedValue } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { ResourceType } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'
import type { Permission } from 'src/hooks/useUserPermissions'
import useRole from 'src/services/hooks/role'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import type { PermissionsStepFormData } from './PermissionsStep'
import { PermissionsStep } from './PermissionsStep'
import { ReviewStep } from './ReviewStep'

type FormData = DetailsStepFormData & PermissionsStepFormData

interface RoleFormProps {
  projectId: number
  roleId?: number
  mode: 'add' | 'edit'
}

function RoleForm({ projectId, roleId, mode }: RoleFormProps) {
  const navigate = useNavigate()

  const isEditRoute = mode === 'edit'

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
  } = useRole(!isLoadingPermissions ? roleId : undefined)

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  // Populate form with role permissions data when editing
  useEffect(() => {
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
  }, [
    role,
    staticPermissions,
    useFormMethods,
  ])
  const { data: isProjectOwner, isLoading: isLoadingProjectOwner } =
    useIsProjectOwner(projectId)
  const isLoading =
    isLoadingPermissions ||
    isLoadingProjectOwner ||
    (isEditRoute && isLoadingRole)
  const isRolePredefined = isDefined(role) && role.is_predefined
  const shouldRedirectUser = !isLoading && (isRolePredefined || !isProjectOwner)

  const searchParams = queryString.parse(window.location.search)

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
        id: roleId,
        projectId: projectId,
        name,
        permissions,
        description: description?.length ? description : undefined,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'role',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (searchParams.returnTo) {
          navigate({ to: searchParams.returnTo as string })
          return
        }

        if (isDefined(data?.id)) {
          navigate({
            to: '/projects/$projectId/roles/$roleId',
            params: { projectId, roleId: data.id },
          })
          return
        }

        navigate({
          to: '/projects/$projectId/roles',
          params: { projectId },
        })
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
    const redirectPath = isProjectOwner
      ? `/projects/${projectId}/roles/${roleId}`
      : `/projects/${projectId}/environments`

    return (
      <Redirect
        to={redirectPath}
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
    searchParams.returnTo
      ? navigate({ to: searchParams.returnTo as string })
      : isEditRoute && isDefined(roleId)
        ? navigate({
            to: '/projects/$projectId/roles/$roleId',
            params: { projectId, roleId },
          })
        : navigate({
            to: '/projects/$projectId/roles',
            params: { projectId },
          })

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
export { RoleForm }
