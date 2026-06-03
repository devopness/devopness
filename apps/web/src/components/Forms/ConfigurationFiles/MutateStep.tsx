import React, { useState } from 'react'
import {
  getColor,
  Input,
  Review,
  ToggleContentButton,
} from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import { Label, Text, TextArea } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { ResourceType } from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import { isDefined } from 'src/utils/type-guards'

function WarningShowHiddenContent() {
  return (
    <div style={{ paddingBottom: '0.625rem' }}>
      <Review
        icon="cloudWarning"
        iconColor={getColor('amber.500')}
        backgroundColor={getColor('amber.150')}
        prefix="WARNING:"
        content="You're now revealing values that may contain secret data!"
      />
    </div>
  )
}

type MutateStepFormData = {
  key: string
  value: string
  description?: string
}

type MutateStepProps = {
  file: ReturnType<typeof useConfigFile>['data']
  resourceType: ResourceType
}

const WARNING_SHOW_FILE_CONTENT =
  'Warning: Value may contain secret data. Click "Reveal" if you feel safe to reveal its content now'

function MutateStep({ file, resourceType }: MutateStepProps) {
  const { register, formState, setValue } = useFormContext<MutateStepFormData>()
  const [
    showFileContent,
    setShowFileContent,
  ] = useState(false)

  return (
    <>
      <Text
        title={`Keep your resources always up-to-date with ${label.files}`}
        subTitle={`
          A ${label.file} contains settings that are specific to an ${label.application}.

          A ${label.file} could be a ".cnf", ".env", ".toml", ".yaml" or any other file
          that you want to be deployed to your ${label.application} directory.

          The location of a ${label.file} is relative from an ${label.application} root
          directory.

          After updating a ${label.file}, please deploy your ${label.application} for
          your changes to take effect.
        `}
      />

      <Label
        value="Name"
        helpValue={`
            The file will be deployed to its relative path under the ${resourceType} root directory.
            If an existing file with the exact same path and name already exists in your
            ${resourceType} repository, its content will be replaced by the value defined here.
          `}
      />
      <Input
        type="text"
        key="key"
        name="key"
        placeholder="name.file"
        error={formState.errors?.key}
        ref={register({
          required: true,
        })}
        defaultValue={file?.key}
      />

      <div
        style={{
          display: 'flex',
          gap: '0.625rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.5rem',
        }}
      >
        <Label
          value="Value"
          helpValue={`
            Before submitting, make sure the data you enter follows
            the exact formatting of your file. If you need to edit them,
            we recommend that you do so in your source file, and then paste
            the updated content back into the field.
          `}
        />
        <ConditionalComponent condition={isDefined(file)}>
          <ToggleContentButton
            showContent={showFileContent}
            style={{ padding: '0 8px' }}
            onClick={() => {
              setShowFileContent((oldIsFileContentVisible) => {
                const isFileContentVisible = !oldIsFileContentVisible
                setValue(
                  'value',
                  isFileContentVisible ? file?.value : WARNING_SHOW_FILE_CONTENT
                )
                return isFileContentVisible
              })
            }}
          />
        </ConditionalComponent>
      </div>

      <ConditionalComponent condition={showFileContent}>
        <WarningShowHiddenContent />
      </ConditionalComponent>

      <TextArea
        type="text"
        key="value"
        name="value"
        error={formState.errors?.value}
        inputref={register({
          required: true,
        })}
        placeholder={`var_1: "example1"
              sub_var_2: "example2"\nvar_3: "example3"\nvar_4: "example4"`}
        readOnly={isDefined(file) ? !showFileContent : false}
        defaultValue={
          isDefined(file)
            ? showFileContent
              ? (file.value ?? undefined)
              : WARNING_SHOW_FILE_CONTENT
            : undefined
        }
      />

      <Label
        value="Description"
        isOptional
        helpValue={`
                The ${label.file} description.
                This is useful to add some context to the file and its purpose.
              `}
      />
      <TextArea
        type="text"
        key="description"
        name="description"
        placeholder={`Add a description to this ${label.file}`}
        error={formState.errors?.description}
        defaultValue={file?.description ?? undefined}
        inputref={register()}
      />
    </>
  )
}

export type { MutateStepFormData }
export { MutateStep, WARNING_SHOW_FILE_CONTENT }
