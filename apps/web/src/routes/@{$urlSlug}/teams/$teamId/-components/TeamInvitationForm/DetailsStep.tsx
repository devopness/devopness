import { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Input, Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form-v7'

import Header from './Header'
import type { TeamInvitationFormData } from './index'

function DetailsStep() {
  const { register, control, watch, formState, setValue, unregister } =
    useFormContext<TeamInvitationFormData>()

  // Watch with subscription to ensure re-renders on change
  const invitationType = watch('type')
  const isPrivate = invitationType === SdkModels.TeamInvitationType.Private

  // Clear and unregister email field when switching to public invitation
  useEffect(() => {
    if (!isPrivate) {
      setValue('email', '')
      unregister('email')
    }
  }, [isPrivate, setValue, unregister])

  const selectOptions = [
    {
      label: 'Public - Anyone with the link can join this project',
      value: SdkModels.TeamInvitationType.Public,
    },
    {
      label: 'Restricted - Only the invited user can join this project',
      value: SdkModels.TeamInvitationType.Private,
    },
  ]

  return (
    <>
      <Header />

      <Label
        value="Invitation type"
        helpValue="'Public' creates a shareable link anyone can use. 'Restricted' sends a private email to a specific person."
      />
      <Controller
        control={control}
        name="type"
        key="type"
        rules={{ required: true }}
        render={({ field: { name, onBlur, onChange, value }, fieldState }) => {
          const selectedOption = selectOptions.find(
            (option) => option.value === value
          )
          return (
            <Select
              options={selectOptions}
              onChange={(newValue) => {
                if (!newValue || !('value' in newValue)) {
                  onChange('')
                  return
                }

                onChange(newValue.value)
              }}
              value={selectedOption}
              error={fieldState.error}
              name={name}
              onBlur={onBlur}
            />
          )
        }}
      />

      {isPrivate && (
        <>
          <Label
            value="Email"
            helpValue="The email address of the person to invite. Example: developer@company.com"
          />
          <Input
            type="email"
            placeholder="example@mail.com"
            error={formState.errors?.email}
            {...register('email', {
              required: isPrivate,
            })}
          />
        </>
      )}
    </>
  )
}

export default DetailsStep
