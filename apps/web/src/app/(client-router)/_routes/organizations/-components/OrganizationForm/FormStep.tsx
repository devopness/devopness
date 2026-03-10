import { Input, Label } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'

import { FormHeader } from './FormHeader'

interface FormStepProps {
  userName?: string
  mode: 'add' | 'edit'
}

type FormValues = {
  name: string
  urlSlug: string
}

function FormStep(props: FormStepProps) {
  const { userName, mode } = props

  const { register, errors } = useFormContext<FormValues>()

  const isEditMode = mode === 'edit'

  return (
    <>
      <FormHeader mode={mode} />
      <Label
        value="Name"
        helpValue={`The display name for your organization. Examples: "Acme Corp", "Engineering Team", "Startup Inc", "DevOps Agency".`}
      />
      <Input
        key="organization_name"
        name="name"
        type="text"
        defaultValue={!isEditMode ? `${userName} Workspace` : undefined}
        placeholder="The name of your organization"
        error={errors?.name}
        ref={register({
          required: true,
          maxLength: {
            value: 255,
            message: 'Name must not exceed 255 characters',
          },
        })}
      />

      {isEditMode && (
        <>
          <Label
            value="URL Slug"
            helpValue="Your organization's unique identifier in URLs (e.g., devopness.com/@acme-corp). This slug will appear in all links to your projects, teams, and roles. Must contain only letters, numbers, and hyphens. Examples: 'acme-corp', 'my-startup', 'dev-team'."
          />
          <Input
            key="organization_url_slug"
            name="urlSlug"
            type="text"
            placeholder="organization-slug"
            error={errors?.urlSlug}
            ref={register({
              required: true,
              maxLength: {
                value: 30,
                message: 'URL Slug must not exceed 30 characters',
              },
              pattern: {
                value: /^[0-9a-zA-Z-]+$/,
                message:
                  'URL Slug can only contain letters, numbers, and hyphens',
              },
              validate: {
                noConsecutiveHyphens: (value) =>
                  !value.includes('--') ||
                  'URL Slug cannot contain consecutive hyphens',
                noLeadingHyphen: (value) =>
                  !value.startsWith('-') ||
                  'URL Slug cannot start with a hyphen',
                noTrailingHyphen: (value) =>
                  !value.endsWith('-') || 'URL Slug cannot end with a hyphen',
              },
            })}
          />
        </>
      )}
    </>
  )
}

export { FormStep }
