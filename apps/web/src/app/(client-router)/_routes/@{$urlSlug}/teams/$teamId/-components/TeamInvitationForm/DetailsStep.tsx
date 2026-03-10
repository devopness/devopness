import { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Input, Label } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import { Select } from 'src/components/Forms'

import Header from './Header'

function DetailsStep() {
  const { register, errors, control, watch, formState, setValue, unregister } =
    useFormContext()

  // Watch with subscription to ensure re-renders on change
  const invitationType = watch('type')
  const isPrivate = invitationType === SdkModels.TeamInvitationType.Private

  // Clear and unregister email field when switching to public invitation
  useEffect(() => {
    if (!isPrivate) {
      setValue('email', '')
      unregister('email')
    }
  }, [
    isPrivate,
    setValue,
    unregister,
  ])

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
        render={({ ref, onChange, value, ...restProps }) => {
          const selectedOption = selectOptions.find(
            (option) => option.value === value
          )
          return (
            <Select
              options={selectOptions}
              onChange={(newValue) => {
                const option = newValue as {
                  value: string
                  label: string
                } | null
                onChange(option?.value || '')
              }}
              value={selectedOption}
              error={formState.errors?.type}
              inputref={ref}
              {...restProps}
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
            name="email"
            type="email"
            placeholder="example@mail.com"
            error={formState.errors?.email}
            ref={register({
              required: isPrivate,
            })}
          />
        </>
      )}
    </>
  )
}

export default DetailsStep
