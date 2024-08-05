import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { Redirect } from '@reach/router'
import path from 'path'
import queryString from 'query-string'

import BuildingStep from './BuildingStep'
import PermissionsStep from './PermissionsStep'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'
import useLocation from 'src/hooks/useLocation'
import useRole from 'src/services/hooks/role'

export interface RolesProps {
  name: string
  description: string
  permissions: Array<string>
}

interface RolesFormProps {
  projectId: string
  roleId: string
}

const EditRoleForm = ({ projectId, roleId }: RolesFormProps) => {
  const { navigate } = useLocation()
  const { triggerNotification } = useNotifications()
  const {
    edit,
    mutate,
    data: role,
    isLoading: isLoadingRole,
  } = useRole(parseInt(roleId), {})
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { data: isProjectOwner, isLoading: isLoadingProjectOwner } =
    useIsProjectOwner()
  const isLoading = isLoadingProjectOwner || isLoadingRole
  const isRolePredefined = !!role && role.is_predefined
  const shouldRedirectUser = !isLoading && (isRolePredefined || !isProjectOwner)

  const useFormMethods = useForm<RolesProps>({
    defaultValues: {
      name: undefined,
      description: undefined,
      permissions: undefined,
    },
    mode: 'onBlur',
  })

  const searchParams = queryString.parse(location.search)

  const [
    editing,
    setEditing,
  ] = useState<boolean>(false)

  const backToRoleDetails = () => navigate(`../`)

  const submitForm = async ({
    name,
    description,
    ...allPermissions
  }: Record<string, any>) => {
    setEditing(true)
    const permissions: string[] = Object.values(allPermissions)
      .flat()
      .filter((permission) => !!permission)

    const updatedRole: SdkModels.RoleUpdate & { id: number } = {
      name,
      permissions,
      description: description.length ? description : undefined,
      id: Number(roleId),
    }

    await edit(
      updatedRole,
      () => {
        setEditing(true)
        triggerNotification({
          resourceType: 'role',
          operation: 'edit',
        })
        mutate()
        searchParams.returnPage ? window.history.back() : backToRoleDetails()
      },
      (error: any) => {
        if (error?.errors) {
          const parsedError = parseApiError(error)
          setFormError({
            message: parsedError.formError.apiMessage,
            errors: error.errors,
          })
          useFormMethods.setError(...parsedError.fieldError)
        } else {
          setFormError({ message: String(error) })
        }
        setEditing(true)
      }
    )
  }

  if (shouldRedirectUser) {
    return (
      <Redirect
        noThrow
        to={
          isProjectOwner
            ? path.join('/', 'projects', projectId, 'roles', roleId)
            : path.join('/', 'projects', projectId, 'environments')
        }
        replace
      />
    )
  }

  if (isLoading || !role) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  const steppers: StepperDataProps<RolesProps>[] = [
    {
      label: 'Role',
      component: (
        <BuildingStep
          name={role.name}
          description={role.description}
        />
      ),
      validateFields: [
        'name',
        'description',
      ],
    },
    {
      label: 'Permissions',
      component: <PermissionsStep defaultPermissions={role.permissions} />,
      validateFields: [],
    },
  ]

  return (
    <>
      <Container noTopMargin>
        <FormProvider {...useFormMethods}>
          <Steppers<RolesProps>
            useFormMethods={useFormMethods}
            steppersData={steppers}
            onSubmit={submitForm}
            error={formError}
            submitting={editing}
            onCancel={backToRoleDetails}
          />
        </FormProvider>
      </Container>
    </>
  )
}

export default EditRoleForm
