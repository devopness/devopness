import React, { useEffect, useMemo } from 'react'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { useStaticApplications } from '@hooks/static'

import { Text, Label } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/Select'
import Select from 'src/components/Forms/Select'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

type StackStepFormData = {
  engine_version: NestedValue<OptionProps<string>>
  programming_language: NestedValue<
    OptionProps<{
      name: string
      language: string
      displayable_name: string
      engine_versions: OptionProps<string>[]
      framework: string
      requires_daemon: boolean
    }>
  >
}

const formatLanguageRuntimes = (
  languagesRuntimes: SdkModels.LanguageRuntime[]
) => {
  const formatEngineOptions = (
    engines: SdkModels.LanguageRuntimeEngineVersions[]
  ) => {
    if (engines.length === 0) {
      return [
        { label: 'None', value: 'none' },
      ]
    }

    return engines
      .map(({ version }) => version)
      .filter(isDefined)
      .map((version) => ({
        label: version,
        value: version,
      }))
  }

  const formatLanguageOrFramework = (
    type: 'language' | 'framework',
    languageData: SdkModels.LanguageRuntime,
    frameworkData: SdkModels.LanguageRuntimeFramework,
    engineVersions: ReturnType<typeof formatEngineOptions>
  ) => {
    const language = languageData.name
    const displayable_name = languageData.name_human_readable
    const engine_versions = engineVersions
    const framework = frameworkData?.name

    const informations = {
      name: language,
      language,
      displayable_name,
      engine_versions,
      framework,
    }

    if (type === 'language') {
      return informations
    } else if (type === 'framework') {
      return {
        ...informations,
        displayable_name: `${languageData.name_human_readable} / ${frameworkData.name_human_readable}`,
      }
    }
  }

  const languagesAndFrameworksList = languagesRuntimes.map((languageData) => {
    const frameworksList = languageData.frameworks

    const engineVersions = formatEngineOptions(languageData.engine_versions)

    const frameworks = frameworksList
      .filter((frameworkData) => frameworkData.name !== 'none')
      .map((frameworkData) =>
        formatLanguageOrFramework(
          'framework',
          languageData,
          frameworkData,
          engineVersions
        )
      )

    const frameworkNone = frameworksList.find(
      (framework) => framework.name === 'none'
    )

    const language =
      frameworkNone &&
      formatLanguageOrFramework(
        'language',
        languageData,
        frameworkNone,
        engineVersions
      )

    return { language, frameworks }
  })

  const languages = languagesAndFrameworksList
    .map((item) => item.language)
    .filter(isDefined)

  const frameworks = languagesAndFrameworksList
    .filter((item) => item.frameworks.length)
    .map((item) => item.frameworks.filter(isDefined))
    .reduce(
      (acc, item) => [
        ...acc,
        ...item,
      ],
      []
    )

  return [
    ...languages,
    ...frameworks,
  ]
}

interface StackStepPageProps {
  application: SdkModels.Application | undefined
}

function StackStep({ application }: StackStepPageProps) {
  const { data: staticApplications } = useStaticApplications()
  const languagesAndFrameworks = useMemo(() => {
    if (!isDefined(staticApplications)) return []
    if (!isDefined(staticApplications.language_runtimes)) return []

    const languagesAndFrameworks = staticApplications.language_runtimes

    if (languagesAndFrameworks.length === 0) return []

    const resultFormatLanguageRuntimes = formatLanguageRuntimes(
      languagesAndFrameworks
    )

    const languagesAndFrameworksSelectOptions =
      resultFormatLanguageRuntimes.map((item) => ({
        icon: item.name,
        label: item.displayable_name,
        value: item,
      }))

    return languagesAndFrameworksSelectOptions
  }, [
    staticApplications,
  ])

  const { programming_language: programmingLanguageSelected } =
    useFormValues<StackStepFormData>()

  const { formState, control, setValue } = useFormContext<StackStepFormData>()

  useEffect(() => {
    if (!isDefined(application)) return

    const languageOrFrameworkCurrent = languagesAndFrameworks.find(
      (item) =>
        item.value.language === application.programming_language &&
        item.value.framework === application.framework
    )

    if (languageOrFrameworkCurrent) {
      setValue('programming_language', languageOrFrameworkCurrent)

      if (application.engine_version) {
        const versionCurrent =
          languageOrFrameworkCurrent.value.engine_versions.find(
            (version) => version.value === application.engine_version
          )
        versionCurrent && setValue('engine_version', versionCurrent)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    application,
    languagesAndFrameworks,
  ])

  return (
    <>
      <Text
        title="Select your application stack"
        subTitle={`
          Define the stack specifications for your application
          and Devopness will set up the servers where the
          application will be available.
        `}
      />

      <Label
        key="programming_language_label"
        value="Stack"
        helpValue={`
          The ${label.application} stack (programming language runtime engine)
          required to run your ${label.application}.
          Note: If your ${label.application} is a web ${label.application}
          that compiles its files during build and deployment, just choose \`HTML\`
        `}
      />
      <Controller
        control={control}
        render={({ ref, onChange, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={languagesAndFrameworks}
            error={formState.errors?.programming_language}
            readOnly={isDefined(application)}
            onChange={(args: any) => {
              setValue('engine_version', null)
              onChange(args)
            }}
            {...controllerProps}
          />
        )}
        key="programming_language"
        name="programming_language"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label
        key="engine_version_label"
        value="Engine Version"
        helpValue={`
          The engine version is the specific version of
          your stack, which supports your application.
        `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={programmingLanguageSelected?.value.engine_versions || []}
            error={formState.errors?.engine_version}
            {...controllerProps}
          />
        )}
        key="engine_version"
        name="engine_version"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export type { StackStepFormData }
export { StackStep }
