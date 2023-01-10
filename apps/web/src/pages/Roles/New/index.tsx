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
import useRoles from 'src/services/hooks/roles'
import int from 'src/utils/int'

export interface RolesProps {
  name: string
  description: string
  permissions: Array<string>
}

interface RolesFormProps {
  projectId: string
}

const NewRoleForm = ({ projectId }: RolesFormProps) => {
  const { navigate } = useLocation()
  const { notifySuccess } = useNotifications()
  const { create, mutate, isCreating } = useRoles(parseInt(projectId), {})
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

  const [creating, setCreating] = useState<boolean>(false)

  const backToRolesList = () => navigate(`../`)

  const submitForm = async ({
    name,
    description,
    ...allPermissions
  }: Record<string, any>) => {
    setCreating(true)
    const permissions: string[] = Object.values(allPermissions)
      .flat()
      .filter((permission) => !!permission)

    const newRole: SdkModels.RoleProjectCreate = {
      name,
      permissions,
    }

    if (description) {
      Object.assign(newRole, { description })
    }

    try {
      await create(Number(projectId), newRole, () => {
        notifySuccess('Role added')
        mutate()
        setCreating(false)
        searchParams.returnPage ? window.history.back() : backToRolesList()
      })
    } catch (error: any) {
      if (error?.errors) {
        const parsedError = parseApiError(error)
        setFormError({
          message: parsedError.formError.apiMessage,
          errors: error.errors,
        })
        useFormMethods.setError(...parsedError.fieldError)
        setCreating(false)
      } else {
        setFormError({ message: String(error) })
        setCreating(false)
      }
    }
  }

  const steppers: StepperDataProps<RolesProps>[] = [
    {
      label: 'Role',
      component: <BuildingStep />,
      validateFields: ['name', 'description'],
    },
    {
      label: 'Permissions',
      component: <PermissionsStep />,
      validateFields: [],
    },
  ]

  return (
    <>
      {isLoadingProfile || isLoadingProject ? (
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
              submitting={creating || isCreating}
              onCancel={backToRolesList}
            />
          </FormProvider>
        </Container>
      )}
    </>
  )
}

export default NewRoleForm
