import { useEffect, useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { useStaticApplications } from '@hooks/static'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import { Label, Text } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import type { OptionProps } from 'src/components/Forms/Select'
import Select from 'src/components/Forms/Select'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

import type { BuildAndDeployFormData } from './BuildAndDeployStep'

type StackStepFormData = {
  engine_version: NestedValue<OptionProps<string>>
  programming_language: NestedValue<
    OptionProps<{
      name: string
      name_human_readable: string
    }>
  >
}

interface StackStepPageProps {
  application: SdkModels.Application | undefined
}

function StackStep({ application }: StackStepPageProps) {
  const { data: staticApplications } = useStaticApplications()
  const {
    programming_language: programmingLanguageSelected,
    engine_version: engineVersionSelected,
  } = useFormValues<StackStepFormData>()
  const { formState, control, setValue, clearErrors } = useFormContext<
    StackStepFormData &
      Pick<
        BuildAndDeployFormData,
        'build_command' | 'install_dependencies_command' | 'root_directory'
      >
  >()

  const supportedLanguagesOptions = useMemo(() => {
    if (!staticApplications?.language_runtimes) return []

    return staticApplications.language_runtimes.map((lang) => ({
      icon: lang.name,
      label: lang.name_human_readable,
      value: {
        name: lang.name,
        name_human_readable: lang.name_human_readable,
      },
    }))
  }, [
    staticApplications,
  ])

  const applicationLanguageOption = useMemo(() => {
    if (!application) return undefined

    return supportedLanguagesOptions.filter(
      ({ value }) => value.name === application.programming_language
    )
  }, [
    application,
    supportedLanguagesOptions,
  ])

  const engineVersionOptions = useMemo(() => {
    if (
      !programmingLanguageSelected ||
      !staticApplications?.language_runtimes
    ) {
      return []
    }

    const selectedLanguage = staticApplications.language_runtimes.find(
      (lang) => lang.name === programmingLanguageSelected.value.name
    )

    if (!selectedLanguage?.engine_versions) {
      return []
    }

    return selectedLanguage.engine_versions
      .filter((version): version is { version: string } => !!version.version)
      .map(
        ({ version }) =>
          ({
            label: version,
            value: version,
          }) satisfies OptionProps<string>
      )
  }, [
    programmingLanguageSelected,
    staticApplications,
  ])

  useEffect(() => {
    if (!isDefined(application) || !staticApplications?.language_runtimes)
      return

    const languageRuntime = staticApplications.language_runtimes.find(
      (lang) => lang.name === application.programming_language
    )

    if (!languageRuntime) return

    setValue('programming_language', {
      icon: languageRuntime.name,
      label: languageRuntime.name_human_readable,
      value: {
        name: languageRuntime.name,
        name_human_readable: languageRuntime.name_human_readable,
      },
    })

    if (!application.engine_version) return

    const engineVersion = languageRuntime.engine_versions.find(
      ({ version }) => version === application.engine_version
    )

    if (!engineVersion) return

    setValue('engine_version', {
      label: engineVersion.version,
      value: engineVersion.version,
    })
  }, [
    application,
    staticApplications,
    setValue,
  ])

  // Move imperative default selection into effect to avoid setState during render
  useEffect(() => {
    if (
      programmingLanguageSelected &&
      engineVersionSelected === null &&
      engineVersionOptions.length > 0
    ) {
      setValue('engine_version', engineVersionOptions.at(0))
    }

    return () => {}
  }, [
    programmingLanguageSelected,
    engineVersionSelected,
    engineVersionOptions,
    setValue,
  ])

  return (
    <>
      <Text
        title={`Select your ${label.application} stack`}
        subTitle={`
          Select the stack and engine version used to build your ${label.application}.
          Devopness will automatically configure the build ${label.servers} for you
          to make sure the required stack is available.
        `}
      />

      <Label
        key="programming_language_label"
        value="Stack"
        helpValue={`
          The tech stack (programming language runtime engine) needed to
          build and run your ${label.application}.
          If your ${label.application} does not require any building and
          consists only of static files (like a simple HTML site), 
          choose \`HTML (static)\`. 
          For all other ${label.applications} that need to install dependencies,
          compile or build during deployment, select the appropriate stack.   
        `}
      />
      <Controller
        control={control}
        render={({ onChange }) => (
          <RadioInput
            data={(applicationLanguageOption ?? supportedLanguagesOptions).map(
              ({ value, ...language }) => ({
                ...language,
                value: value.name,
                defaultChecked:
                  isDefined(application) &&
                  application.programming_language === value.name,
              })
            )}
            name="programming_language"
            error={formState.errors?.programming_language}
            inputProps={{
              onChange: ({ target }) => {
                const selectedLanguage = supportedLanguagesOptions.find(
                  (lang) => lang.value.name === target.value
                )
                if (!selectedLanguage) return

                setValue('programming_language', selectedLanguage)
                clearErrors('programming_language')

                setValue('engine_version', null)
                clearErrors('engine_version')

                setValue('root_directory', '')
                clearErrors('root_directory')

                setValue('install_dependencies_command', '')
                clearErrors('install_dependencies_command')

                setValue('build_command', '')
                clearErrors('build_command')

                onChange(selectedLanguage)
              },
              disabled: isDefined(application),
            }}
          />
        )}
        key="programming_language"
        name="programming_language"
        defaultValue={null}
        rules={{
          required: true,
        }}
      />

      <Label
        key="engine_version_label"
        value="Engine Version"
        helpValue={`
          The engine version refers to the specific version of the selected 
          tech stack (e.g., runtime or language version) that will be used to 
          build and run your ${label.application}. 
          Make sure to choose the version that matches your
          ${label.application}'s requirements.
        `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={engineVersionOptions}
            error={formState.errors?.engine_version}
            isDisabled={!programmingLanguageSelected}
            {...controllerProps}
          />
        )}
        key="engine_version"
        name="engine_version"
        rules={{
          required: true,
        }}
        defaultValue={engineVersionOptions.at(0) ?? null}
      />
    </>
  )
}

export { StackStep }
export type { StackStepFormData }
