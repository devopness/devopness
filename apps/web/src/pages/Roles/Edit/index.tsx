import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import queryString from 'query-string'

import BuildingStep from './BuildingStep'
import PermissionsStep from './PermissionsStep'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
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
  const { notifySuccess } = useNotifications()
  const {
    edit,
    mutate,
    isEditing,
    role,
    isLoading: isLoadingRole,
  } = useRole(parseInt(roleId), {})
  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)
  const { project, loading: isLoadingProject } = useProject(
    projectId.toString(),
    {
      revalidateOnFocus: true,
    }
  )
  const { profile, isLoading: isLoadingProfile } = useProfile({
    revalidateOnFocus: true,
  })

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.data.created_by_user?.id) {
        navigate(`/projects/${projectId}/environments/`)
      }
    }
  }, [navigate, profile, project, projectId])

  const useFormMethods = useForm<RolesProps>({
    defaultValues: {
      name: undefined,
      description: undefined,
      permissions: undefined,
    },
    mode: 'onBlur',
  })

  const searchParams = queryString.parse(location.search)

  const [editing, setEditing] = useState<boolean>(false)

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

    const updatedRole: SdkModels.RoleUpdate = {
      id: Number(roleId),
      name,
      permissions,
    }

    if (description) {
      Object.assign(updatedRole, { description })
    }

    try {
      await edit(Number(roleId), updatedRole, () => {
        notifySuccess('Updated role')
        mutate()
        setEditing(false)
        searchParams.returnPage ? window.history.back() : backToRoleDetails()
      })
    } catch (error: any) {
      if (error?.errors) {
        const parsedError = parseApiError(error)
        setFormError({
          message: parsedError.formError.apiMessage,
          errors: error.errors,
        })
        useFormMethods.setError(...parsedError.fieldError)
        setEditing(false)
      } else {
        setFormError({ message: String(error) })
        setEditing(false)
      }
    }
  }

  const steppers: StepperDataProps<RolesProps>[] = [
    {
      label: 'Role',
      component: (
        <BuildingStep
          name={role?.data?.name}
          description={role?.data?.description}
        />
      ),
      validateFields: ['name', 'description'],
    },
    {
      label: 'Permissions',
      component: (
        <PermissionsStep defaultPermissions={role?.data?.permissions} />
      ),
      validateFields: [],
    },
  ]

  return (
    <>
      {isLoadingProfile || isLoadingProject || isLoadingRole ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <Container noTopMargin>
          <FormProvider {...useFormMethods}>
            <Steppers<RolesProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              error={formError}
              submitting={editing || isEditing}
              onCancel={backToRoleDetails}
            />
          </FormProvider>
        </Container>
      )}
    </>
  )
}

export default EditRoleForm
