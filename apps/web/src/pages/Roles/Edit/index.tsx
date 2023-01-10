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
import int from 'src/utils/int'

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
    role,
    isLoading: isLoadingRole,
  } = useRole(parseInt(roleId), {})
  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)
  const { project, loading: isLoadingProject } = useProject(int(projectId), {
    revalidateOnFocus: true,
  })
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
        notifySuccess('Updated role.')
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
              submitting={editing}
              onCancel={backToRoleDetails}
            />
          </FormProvider>
        </Container>
      )}
    </>
  )
}

export default EditRoleForm
