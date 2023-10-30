import React, { useEffect, useMemo } from 'react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { Text, Label } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/Select'
import Select from 'src/components/Forms/Select'
import { useFormValues } from 'src/hooks/useFormValues'
import { useStaticApplications } from 'src/services/hooks/staticApplications'
import { isDefined } from 'src/utils/type-guards'

type StackStepFormData = {
  engine_version: NestedValue<OptionProps<string>>
  install_dependencies: NestedValue<
    OptionProps<{
      install_dependencies_dev: boolean
      install_dependencies_prod: boolean
    }>
  >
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

const INSTALL_DEPENDENCIES_OPTIONS: UnpackNestedValue<
  StackStepFormData['install_dependencies']
>[] = [
    {
      label: 'Production',
      value: {
        install_dependencies_dev: false,
        install_dependencies_prod: true,
      },
    },
    {
      label: 'Dev',
      value: {
        install_dependencies_dev: true,
        install_dependencies_prod: false,
      },
    },
    {
      label: 'Both',
      value: {
        install_dependencies_dev: true,
        install_dependencies_prod: true,
      },
    },
    {
      label: 'None',
      value: {
        install_dependencies_dev: false,
        install_dependencies_prod: false,
      },
    },
  ]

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
    const requires_daemon = !!frameworkData?.defaults?.requires_daemon

    const informations = {
      name: language,
      language,
      displayable_name,
      engine_versions,
      framework,
      requires_daemon,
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

    const installDependencyCurrent = INSTALL_DEPENDENCIES_OPTIONS.find(
      ({
        value: {
          install_dependencies_dev: devDependencies,
          install_dependencies_prod: dependencies,
        },
      }) =>
        devDependencies === application.install_dependencies_dev &&
        dependencies === application.install_dependencies_prod
    )

    installDependencyCurrent &&
      setValue('install_dependencies', installDependencyCurrent)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    application,
    languagesAndFrameworks,
  ])

  return (
    <>
      <Text
        title="What technologies your application is built on?"
        subTitle={`
        Enter the name and technological specifications of
        your application and Devopness will provide the setup
        on the servers where the application will be available.
      `}
      />

      <Label
        key="programming_language_label"
        value="Stack"
        help
        helpValue={`
        A stack is a combination of software products and/or programming
        languages used to create a application.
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
            onChange={(args) => {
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
        help
        helpValue={`The engine version is the specific version of your stack which support your application.`}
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

      <Label
        key="install_dependencies_label"
        value="Install for this environment dependencies of:"
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={INSTALL_DEPENDENCIES_OPTIONS}
            error={formState.errors?.install_dependencies}
            {...controllerProps}
          />
        )}
        key="install_dependencies"
        name="install_dependencies"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export type { StackStepFormData }
export { StackStep }
