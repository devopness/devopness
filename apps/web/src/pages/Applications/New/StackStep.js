import React, { useState, useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import PropTypes from 'prop-types'

import { useStaticData } from 'app/redux/static-data'

import { Text, Label, Select } from 'src/components/Forms'

const defaultInstallDependence = {
  label: 'Production',
  value: 1,
  install_dependencies_dev: false,
  install_dependencies_prod: true,
}

const StackStep = ({ headerTitle, headerSubTitle }) => {
  const [languagesAndFrameworks, setLanguagesAndFrameworks] = useState([])
  const [
    programmingLanguageSelected,
    setProgrammingLanguageSelected,
  ] = useState({})

  const { fetchApplicationOptions, staticData, resetOptions } = useStaticData()

  const { formState, control, watch, setValue } = useFormContext()

  const { applications } = staticData

  const watchProgrammingLanguage = watch('programming_language')

  const handleJoinLanguagesAndFrameworks = (languagesAndFrameworksList) => {
    const languages = languagesAndFrameworksList.map((item) => item.language)
    const frameworks = languagesAndFrameworksList
      .filter((item) => item.frameworks.length)
      .map((item) => item.frameworks)

    const frameworkList = [].concat(...frameworks)
    const languagesAndFrameworks = [].concat(...languages, frameworkList)
    return languagesAndFrameworks
  }

  const handleFormatSelectOptionsEngine = (engines) => {
    if (engines && engines.length) {
      return engines.map((engine) => ({
        label: engine.version,
        value: engine.version,
      }))
    } else {
      return [{ label: 'None', value: 'none' }]
    }
  }

  const handleGetModel = (
    name,
    displayable_name,
    engine_versions,
    framework,
    requires_daemon
  ) => ({
    language: name,
    name: name,
    displayable_name: displayable_name,
    engine_versions: engine_versions,
    framework: framework,
    requires_daemon: requires_daemon,
  })

  const handleFormatLanguageRuntimes = (languagesRuntimes) => {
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
        frameworkNone.name,
        frameworkNone.defaults.requires_daemon
      )

      const frameworks = languageData.frameworks
        .filter((frameworkData) => frameworkData.name !== 'none')
        .map((frameworkData) =>
          handleGetModel(
            languageData.name,
            `${languageData.name_human_readable} / ${frameworkData.name_human_readable}`,
            engineVersions,
            frameworkData.name,
            frameworkData.defaults.requires_daemon
          )
        )

      return { language, frameworks }
    })

    return handleJoinLanguagesAndFrameworks(listLanguagesAndFrameworks)
  }

  const handleChangeOptionLanguage = (option) => {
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
  }, [watchProgrammingLanguage])

  useEffect(() => {
    if (applications.language_runtimes) {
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
  }, [applications.language_runtimes])

  useEffect(() => {
    fetchApplicationOptions()
    setValue('install_dependencies', defaultInstallDependence)

    return () => resetOptions()
  }, [])

  return (
    <>
      <Text title={headerTitle} subTitle={headerSubTitle} />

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

StackStep.propTypes = {
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default StackStep
