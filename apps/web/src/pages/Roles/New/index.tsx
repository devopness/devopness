import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import queryString from 'query-string'

import BuildingStep from './BuildingStep'
import PermissionsStep from './PermissionsStep'
import { Alert, Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useRoles from 'src/services/hooks/roles'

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
  const { setError } = useForm()
  const { notifySuccess } = useNotifications()
  const { create } = useRoles(parseInt(projectId))
  const [formError, setFormError] = useState<string | null>(null)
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

  const backToRolesList = () => navigate(`../`)

  const submitForm = async ({ name }: Record<string, any>) => {
    const newRole: SdkModels.RoleCreate = {
      name,
      permissions: [],
    }

    try {
      await create(Number(projectId), newRole, () => {
        notifySuccess('Role added')
        searchParams.returnPage ? window.history.back() : backToRolesList()
      })
    } catch (error: any) {
      if (error?.errors) {
        const parsedError = parseApiError(error)
        setFormError(parsedError.formError.apiMessage)
        setError(...parsedError.fieldError)
      } else {
        setFormError(String(error))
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
      validateFields: ['name', 'description'],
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
          {formError && <Alert type="error" alertDescription={formError} />}
          <FormProvider {...useFormMethods}>
            <Steppers<RolesProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              onCancel={backToRolesList}
            />
          </FormProvider>
        </Container>
      )}
    </>
  )
}

export default NewRoleForm
