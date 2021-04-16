import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'

import { useStaticData } from 'src/app/redux/static-data'
import { useApplications } from 'src/app/redux/applications'

import { Text, Label } from 'src/components/Forms'
import Select, { OptionProps } from 'src/components/Forms/Select'

interface InstallDependenceOptions
  extends SdkModels.LanguageRuntimeFrameworkDefaults {
  label: string
  value: any
}

const StackStep = () => {
  const [languagesAndFrameworks, setLanguagesAndFrameworks] = useState<
    OptionProps[]
  >([])
  const [
    programmingLanguageSelected,
    setProgrammingLanguageSelected,
  ] = useState<Record<string, any>>({})

  const { openedApplication } = useApplications()

  const { fetchApplicationOptions, staticData, resetOptions } = useStaticData()

  const { formState, control, watch, setValue } = useFormContext()

  const { applications } = staticData

  const watchProgrammingLanguage = watch('programming_language')

  const handleJoinLanguagesAndFrameworks = (
    languagesAndFrameworksList: any
  ) => {
    const languages = languagesAndFrameworksList.map(
      (item: Record<string, any>) => item.language
    )
    const frameworks = languagesAndFrameworksList
      .filter((item: Record<string, any>) => item.frameworks.length)
      .map((item: Record<string, any>) => item.frameworks)

    const frameworkList = [].concat(...frameworks)
    const languagesAndFrameworks = [].concat(...languages, frameworkList)

    return languagesAndFrameworks
  }

  const handleFormatSelectOptionsEngine = (
    engines: Record<string, any>[]
  ): InstallDependenceOptions[] => {
    if (engines.length) {
      return engines.map((engine: Record<string, any>) => ({
        label: engine.version,
        value: engine.version,
      }))
    }

    return [{ label: 'None', value: 'none' }]
  }

  const handleInformationModel = (
    type: 'language' | 'framework',
    languageData: Record<string, any>,
    frameworkData: SdkModels.LanguageRuntimeFramework,
    engineVersions: InstallDependenceOptions[]
  ) => {
    const language = languageData.name
    const displayable_name = languageData.name_human_readable
    const engine_versions = engineVersions
    const framework = frameworkData?.name
    const requires_daemon = frameworkData?.defaults?.requires_daemon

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

  const handleFormatLanguageRuntimes = (
    languagesRuntimes: SdkModels.LanguageRuntime[]
  ) => {
    const listLanguagesAndFrameworks = languagesRuntimes.map(
      (languageData: SdkModels.LanguageRuntime) => {
        const frameworksList: SdkModels.LanguageRuntimeFramework[] =
          languageData.frameworks

        const engineVersions: InstallDependenceOptions[] = handleFormatSelectOptionsEngine(
          languageData.engine_versions
        )

        const frameworks = frameworksList
          .filter(
            (frameworkData: SdkModels.LanguageRuntimeFramework) =>
              frameworkData.name !== 'none'
          )
          .map((frameworkData: SdkModels.LanguageRuntimeFramework) =>
            handleInformationModel(
              'framework',
              languageData,
              frameworkData,
              engineVersions
            )
          )

        const frameworkNone = frameworksList.find(
          (framework: SdkModels.LanguageRuntimeFramework) => {
            return framework.name === 'none'
          }
        )

        const language =
          frameworkNone &&
          handleInformationModel(
            'language',
            languageData,
            frameworkNone,
            engineVersions
          )

        return { language, frameworks }
      }
    )

    return handleJoinLanguagesAndFrameworks(listLanguagesAndFrameworks)
  }

  const installDependencesOptions: InstallDependenceOptions[] = [
    {
      label: 'Production',
      value: 1,
      install_dependencies_dev: false,
      install_dependencies_prod: true,
    },
    {
      label: 'Dev',
      value: 2,
      install_dependencies_dev: true,
      install_dependencies_prod: false,
    },
    {
      label: 'Both',
      value: 3,
      install_dependencies_dev: true,
      install_dependencies_prod: true,
    },
    {
      label: 'None',
      value: 4,
      install_dependencies_dev: false,
      install_dependencies_prod: false,
    },
  ]

  const handleSetDefaultValues = (
    languagesAndFrameworks: Record<string, any>[]
  ) => {
    const {
      framework,
      programming_language,
      engine_version,
      install_dependencies_dev,
      install_dependencies_prod,
    }: SdkModels.Application = openedApplication.data

    const languageOrFrameworkCurrent = languagesAndFrameworks.find(
      (item: Record<string, any>) => {
        return (
          item.value.language === programming_language &&
          item.value.framework === framework
        )
      }
    )

    if (languageOrFrameworkCurrent) {
      setValue('programming_language', languageOrFrameworkCurrent)

      if (engine_version) {
        const versionCurrent = languageOrFrameworkCurrent.value.engine_versions.find(
          (version: InstallDependenceOptions) => {
            return version.value === engine_version
          }
        )
        versionCurrent && setValue('engine_version', versionCurrent)
      }
    }

    const installDependenceCurrent = installDependencesOptions.find(
      (installDependence: InstallDependenceOptions) => {
        return (
          installDependence.install_dependencies_dev ===
            install_dependencies_dev &&
          installDependence.install_dependencies_prod ===
            install_dependencies_prod
        )
      }
    )
    installDependenceCurrent &&
      setValue('install_dependencies', installDependenceCurrent)
  }

  const handleChangeOptionLanguage = (option: InstallDependenceOptions) => {
    if (option) {
      const isRequiredDaemon = option.value.requires_daemon
      const dynamicProccessDaemon = isRequiredDaemon
        ? { label: 'Yes', value: true }
        : { label: 'No', value: false }

      setValue('run_type', dynamicProccessDaemon)
    }
  }

  const handleLanguageAndFrameworkOptions = () => {
    const languagesAndFrameworks: SdkModels.LanguageRuntime[] | null =
      applications.language_runtimes

    if (languagesAndFrameworks && languagesAndFrameworks.length) {
      const resultFormatLanguageRuntimes: Record<
        string,
        any
      >[] = handleFormatLanguageRuntimes(languagesAndFrameworks)

      const languagesAndFrameworksSelectOptions = resultFormatLanguageRuntimes.map(
        (item) => ({
          icon: item.name,
          label: item.displayable_name,
          value: item,
        })
      )

      setLanguagesAndFrameworks(languagesAndFrameworksSelectOptions)
      handleSetDefaultValues(languagesAndFrameworksSelectOptions)
    }
  }

  useEffect(() => {
    if (watchProgrammingLanguage) {
      setProgrammingLanguageSelected(watchProgrammingLanguage.value)
      handleChangeOptionLanguage(watchProgrammingLanguage)
    }
  }, [watchProgrammingLanguage])

  useEffect(() => {
    if (openedApplication.data && applications.language_runtimes) {
      handleLanguageAndFrameworkOptions()
    }
  }, [openedApplication.data, applications.language_runtimes])

  useEffect(() => {
    fetchApplicationOptions()

    return () => {
      resetOptions()
    }
  }, [])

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
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
            options={languagesAndFrameworks}
            error={formState.errors?.programming_language}
            readOnly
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
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
            options={programmingLanguageSelected?.engine_versions || []}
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
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
            options={installDependencesOptions}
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

export default StackStep
