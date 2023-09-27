import React, { useState, useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { Text, Label, Select } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/Select'
import { useStaticApplications } from 'src/services/hooks/staticApplications'

const defaultInstallDependence = {
  label: 'Production',
  value: {
    id: 1,
    install_dependencies_dev: false,
    install_dependencies_prod: true,
  },
}

interface StackStepProps {
  headerTitle: string
  headerSubTitle: string
}

type ProgrammingLanguage = {
  name: string
  language: string
  displayable_name: string
  engine_versions: { label: string; value: string }[]
  framework: string
  requires_daemon: false
}

export default function StackStep({
  headerTitle,
  headerSubTitle,
}: StackStepProps) {
  const [
    languagesAndFrameworks,
    setLanguagesAndFrameworks,
  ] = useState<OptionProps[]>([])
  const [
    programmingLanguageSelected,
    setProgrammingLanguageSelected,
  ] = useState<ProgrammingLanguage | null>(null)

  const { formState, control, watch, setValue } = useFormContext()

  const { data: applications } = useStaticApplications()

  const watchProgrammingLanguage = watch('programming_language')

  const handleFormatSelectOptionsEngine = (
    engines: SdkModels.LanguageRuntimeEngineVersions[]
  ) => {
    if (engines && engines.length) {
      return engines.map((engine) => ({
        label: engine.version,
        value: engine.version,
      }))
    } else {
      return [
        { label: 'None', value: 'none' },
      ]
    }
  }

  const handleGetModel = (
    name: string,
    displayable_name: string,
    engine_versions: any,
    framework: string,
    requires_daemon: boolean
  ) => ({
    language: name,
    name: name,
    displayable_name: displayable_name,
    engine_versions: engine_versions,
    framework: framework,
    requires_daemon: requires_daemon,
  })

  const handleFormatLanguageRuntimes = (
    languagesRuntimes: SdkModels.LanguageRuntime[]
  ) => {
    const listLanguagesAndFrameworks = languagesRuntimes.map((languageData) => {
      const frameworkNone = languageData.frameworks.find(
        ({ name }) => name === 'none'
      )
      const engineVersions = handleFormatSelectOptionsEngine(
        languageData.engine_versions
      )

      const language = handleGetModel(
        languageData.name,
        languageData.name_human_readable,
        engineVersions,
        frameworkNone?.name ?? 'none',
        frameworkNone?.defaults.requires_daemon ?? false
      )

      const frameworks = languageData.frameworks
        .filter((frameworkData) => frameworkData.name !== 'none')
        .map((frameworkData) =>
          handleGetModel(
            languageData.name,
            `${languageData.name_human_readable} / ${frameworkData.name_human_readable}`,
            engineVersions,
            frameworkData.name,
            frameworkData.defaults.requires_daemon ?? false
          )
        )

      return { language, frameworks }
    })

    const handleJoinLanguagesAndFrameworks = (
      languagesAndFrameworksList: typeof listLanguagesAndFrameworks
    ) => {
      const languages = languagesAndFrameworksList.map((item) => item.language)
      const frameworkList = languagesAndFrameworksList
        .filter((item) => item.frameworks.length)
        .map((item) => item.frameworks)
        .flat(1)

      const languagesAndFrameworks = [
        ...languages,
        ...frameworkList,
      ]
      return languagesAndFrameworks
    }

    return handleJoinLanguagesAndFrameworks(listLanguagesAndFrameworks)
  }

  const handleChangeOptionLanguage = (
    option: { value: { requires_daemon: boolean | undefined } } | undefined
  ) => {
    if (option) {
      const isRequiredDaemon = option.value.requires_daemon
      const dynamicProccessDaemon = isRequiredDaemon
        ? { label: 'Yes', value: true }
        : { label: 'No', value: false }

      setValue('run_type', dynamicProccessDaemon)
    }
  }

  useEffect(() => {
    if (watchProgrammingLanguage) {
      setValue('engine_version', null)
      setProgrammingLanguageSelected(watchProgrammingLanguage.value)
      handleChangeOptionLanguage(watchProgrammingLanguage)
    }
  }, [
    watchProgrammingLanguage,
  ])

  useEffect(() => {
    if (applications && applications.language_runtimes) {
      const languagesAndFrameworks = handleFormatLanguageRuntimes(
        applications.language_runtimes
      )

      const stackList = languagesAndFrameworks.map((item) => ({
        icon: item.name,
        label: item.displayable_name,
        value: item,
      }))

      setLanguagesAndFrameworks(stackList)
    }
  }, [
    applications?.language_runtimes,
  ])

  useEffect(() => {
    setValue('install_dependencies', defaultInstallDependence)
  }, [])

  return (
    <>
      <Text
        title={headerTitle}
        subTitle={headerSubTitle}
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
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={languagesAndFrameworks}
            error={formState.errors?.programming_language}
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
        helpValue={`
        The engine version is the specific version of your stack which
        support your application.
      `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={programmingLanguageSelected?.engine_versions || []}
            error={formState.errors?.engine_version}
            {...controllerProps}
          />
        )}
        key="engine_version"
        name="engine_version"
        defaultValue={null}
        rules={{ required: true }}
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
            options={[
              {
                label: 'Production',
                value: {
                  id: 1,
                  install_dependencies_dev: false,
                  install_dependencies_prod: true,
                },
              },
              {
                label: 'Dev',
                value: {
                  id: 2,
                  install_dependencies_dev: true,
                  install_dependencies_prod: false,
                },
              },
              {
                label: 'Both',
                value: {
                  id: 3,
                  install_dependencies_dev: true,
                  install_dependencies_prod: true,
                },
              },
              {
                label: 'None',
                value: {
                  id: 4,
                  install_dependencies_dev: false,
                  install_dependencies_prod: false,
                },
              },
            ]}
            error={formState.errors?.install_dependencies}
            {...controllerProps}
          />
        )}
        key="install_dependencies"
        name="install_dependencies"
        defaultValue={null}
        rules={{ required: true }}
      />
    </>
  )
}
