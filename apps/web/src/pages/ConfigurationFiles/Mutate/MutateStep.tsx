import React, { useState } from 'react'
import { useFormContext } from 'react-hook-form'

import Button, { ButtonType } from 'src/components/Button'
import { Text, TextArea, Label, Input } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import type { ResourceType } from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import type { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import { isDefined } from 'src/utils/type-guards'

type MutateStepFormData = {
  key: string
  value: string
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
        title={`Copy and paste multiple environment variables from a configuration file`}
        subTitle={`
            Your file will be registered from the ${resourceType} root directory,
            and a new deployment is required for your changes to take effect.
            You can paste the contents of a configuration file (e.g.: ".cnf", ".env", ".toml", ".yaml")
            or any other file that you want to be deployed to ${resourceType} your  directory.
          `}
      />

      <Label
        value="File"
        help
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
        inputref={register({ required: true })}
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
          help
          helpValue={`
            Before submitting, make sure the data you enter follows
            the exact formatting of your file. If you need to edit them,
            we recommend that you do so in your source file, and then paste
            the updated content back into the field.
          `}
        />
        <ConditionalComponent condition={isDefined(file)}>
          <Button
            type="button"
            typeSize="medium"
            buttonType={ButtonType.OutlinedAuxiliary}
            style={{
              color: getColor('tailwind.gray.375'),
              borderColor: getColor('tailwind.gray.250'),
              backgroundColor: getColor('tailwind.blue.25'),
            }}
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
          >
            <>{showFileContent ? 'Hide' : 'Reveal'} value</>
          </Button>
        </ConditionalComponent>
      </div>

      <ConditionalComponent condition={showFileContent}>
        <div style={{ paddingBottom: '0.625rem' }}>
          <ReviewContentComponent
            icon="warningCloud"
            iconColor={getColor('tailwind.yellow.600')}
            backgroundColor={getColor('tailwind.yellow.200')}
            prefix="WARNING:"
            content={`
              You're now revealing values that may contain secret data!
            `}
          />
        </div>
      </ConditionalComponent>

      <TextArea
        type="text"
        key="value"
        name="value"
        error={formState.errors?.value}
        inputref={register({ required: true })}
        placeholder={`var_1: "example1"
              sub_var_2: "example2"\nvar_3: "example3"\nvar_4: "example4"`}
        readOnly={isDefined(file) ? !showFileContent : false}
        defaultValue={
          isDefined(file)
            ? showFileContent
              ? file.value
              : WARNING_SHOW_FILE_CONTENT
            : undefined
        }
      />
    </>
  )
}

export type { MutateStepFormData }
export { MutateStep, WARNING_SHOW_FILE_CONTENT }
