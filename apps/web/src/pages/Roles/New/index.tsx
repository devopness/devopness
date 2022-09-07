import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import BuildingStep from './BuildingStep'
import PermissionsStep from './PermissionsStep'
import { Container } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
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
  const useFormMethods = useForm<RolesProps>({
    defaultValues: {
      name: undefined,
      description: undefined,
      permissions: undefined,
    },
    mode: 'onBlur',
  })

  const { setError } = useForm()
  const { notifySuccess } = useNotifications()
  const { navigate } = useLocation()
  const { create, mutate, isCreating } = useRoles(parseInt(projectId), {})
  const [formError, setFormError] = useState<string | null>(null)

  const backToRolesList = () => navigate(`../`)

  const onCancel = () => {
    navigate('../')
  }

  const submitForm = async ({ name }: Record<string, any>) => {
    const newRole: SdkModels.RoleCreate = {
      name,
      permissions: [],
    }

    try {
      await create(Number(projectId), newRole, () => {
        notifySuccess('Role added')
        mutate()
        backToRolesList()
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
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<RolesProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={submitForm}
          onCancel={onCancel}
        />
      </FormProvider>
    </Container>
  )
}

export default NewRoleForm
