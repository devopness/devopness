import React, { useState } from 'react'
import {
  getColor,
  Input,
  Radio,
  Review,
  ToggleContentButton,
} from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import { Label, Text, TextArea } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { ResourceType } from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import { isDefined } from 'src/utils/type-guards'

import { isConfigFileSymlink } from './helpers'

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

type EntryKind = 'file' | 'symlink'

type MutateStepFormData = {
  key: string
  value: string
  description?: string
  entry_kind: EntryKind
}

type MutateStepProps = {
  file: ReturnType<typeof useConfigFile>['data']
  resourceType: ResourceType
}

const WARNING_SHOW_FILE_CONTENT =
  'Warning: Value may contain secret data. Click "Reveal" if you feel safe to reveal its content now'

function MutateStep({ file, resourceType }: MutateStepProps) {
  const { register, formState, setValue, control, watch } =
    useFormContext<MutateStepFormData>()
  const [
    showFileContent,
    setShowFileContent,
  ] = useState(false)

  const defaultEntryKind = isConfigFileSymlink(file) ? 'symlink' : 'file'
  const isSymlink = isConfigFileSymlink({
    entry_kind: watch('entry_kind') ?? defaultEntryKind,
  })

  return (
    <>
      <Text
        title={`Manage ${label.application} files and symbolic links`}
        subTitle={`
          Create files that belong to a single deployment, or shared files and
          folders that stay available across deploys.

          If a file or link already exists at the same path under the ${resourceType}
          root directory, Devopness replaces it during deploy.

          After updating any of these items, deploy your ${label.application} for
          the changes to take effect.
        `}
      />

      <Label
        value="Name"
        helpValue={`
          For files, use a relative path such as \`.env\` or \`storage/oauth-public.key\`.
          For symbolic links, use the link path as the name and the destination path as
          the value, for example \`path/to/my-custom-file\` ->
          \`${'${APP_SHARED_DIR}'}/path/to/my-shared-folder\`.
        `}
      />
      <Input
        type="text"
        key="key"
        name="key"
        placeholder={isSymlink ? 'path/to/my-custom-file' : '.env'}
        error={formState.errors?.key}
        ref={register({
          required: true,
        })}
        defaultValue={file?.key}
      />

      <Label
        value="Kind"
        helpValue={`
          Choose if this entry stores file content or creates a symbolic link to
          a file or folder.
        `}
      />
      <Controller
        control={control}
        render={({ name, value, onChange }) => (
          <Radio.Root
            label=""
            name={name}
            value={value ?? defaultEntryKind}
            onChange={onChange}
            error={formState.errors?.entry_kind?.message as string | undefined}
          >
            <Radio.Item
              label="File"
              value="file"
              disabled={isDefined(file)}
            />
            <Radio.Item
              label="Symbolic link"
              value="symlink"
              disabled={isDefined(file)}
            />
          </Radio.Root>
        )}
        key="entry_kind"
        name="entry_kind"
        defaultValue={defaultEntryKind}
        rules={{
          required: true,
        }}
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
          value={isSymlink ? 'Link target' : 'Value'}
          helpValue={
            isSymlink
              ? `
                Enter the file or folder path this symbolic link should point to.
                Shared paths can start with \`${'${APP_SHARED_DIR}'}/\`.
                For example, \`${'${APP_SHARED_DIR}'}/path/to/my-shared-folder\`.
              `
              : `
                Before submitting, make sure the data you enter follows the exact
                formatting of your file. If you need to edit it, we recommend that
                you do so in your source file, and then paste the updated content
                back into the field.
              `
          }
        />
        <ConditionalComponent condition={!isSymlink && isDefined(file)}>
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

      <ConditionalComponent condition={!isSymlink && showFileContent}>
        <WarningShowHiddenContent />
      </ConditionalComponent>

      {isSymlink ? (
        <Input
          type="text"
          key="value"
          name="value"
          error={formState.errors?.value}
          ref={register({
            required: true,
          })}
          placeholder={`${'${APP_SHARED_DIR}'}/path/to/my-shared-folder`}
          defaultValue={file?.value ?? undefined}
        />
      ) : (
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
      )}

      <Label
        value="Description"
        isOptional
        helpValue={`
          Add context about this file or link and what it is used for.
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
