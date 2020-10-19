import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'

import { useStaticData } from 'app/redux/static-data'

import {
  Text,
  Label,
  Select,
} from '../../../components/Forms'

const StackStep = ({ useFormContext, headerTitle, headerSubTitle }) => {
  const [languagesAndFrameworks, setLanguagesAndFrameworks] = useState([])
  const [programmingLanguageSelected, setProgrammingLanguageSelected] = useState({})

  const {
    fetchApplicationOptions,
    staticData,
    resetOptions,
  } = useStaticData()

  const {
    errors,
    control,
    watch,
    setValue
  } = useFormContext()

  const { applications } = staticData

  const watchProgrammingLanguage = watch('programming_language')

  const handleJoinLanguagesAndFrameworks = (languagesAndFrameworksList) => {
    const languages = languagesAndFrameworksList.map(item => item.language)
    const frameworks = languagesAndFrameworksList
      .filter(item => item.frameworks.length)
      .map(item => item.frameworks)

    const frameworkList = [].concat(...frameworks)
    const languagesAndFrameworks = [].concat(...languages, frameworkList)
    return languagesAndFrameworks
  }

  const handleFormatSelectOptionsEngine = (engines) => {
    if (engines && engines.length) {
      return engines.map(engine => ({ label: engine.version, value: engine.version }))
    } else {
      return [{ label: 'None', value: 'none' }]
    }
  }

  const handleGetModel = (name, displayable_name, engine_versions, framework, requires_daemon) => ({
    language: name,
    name: name,
    displayable_name: displayable_name,
    engine_versions: engine_versions,
    framework: framework,
    requires_daemon: requires_daemon
  })

  const handleFormatLanguageRuntimes = (languagesRuntimes) => {
    const listLanguagesAndFrameworks = languagesRuntimes.map((languageData) => {
      const frameworkNone = languageData.frameworks.find(({ name }) => (name === 'none'))
      const engineVersions = handleFormatSelectOptionsEngine(languageData.engine_versions)

      const language = handleGetModel(
        languageData.name,
        languageData.name_human_readable,
        engineVersions,
        frameworkNone.name,
        frameworkNone.defaults.requires_daemon
      )

      const frameworks = languageData.frameworks
        .filter((frameworkData) => (frameworkData.name !== 'none'))
        .map((frameworkData) => handleGetModel(
          languageData.name,
          `${languageData.name_human_readable} / ${frameworkData.name_human_readable}`,
          engineVersions,
          frameworkData.name,
          frameworkData.defaults.requires_daemon
        ))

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
      const languagesAndFrameworks = handleFormatLanguageRuntimes(applications.language_runtimes)
      setLanguagesAndFrameworks(languagesAndFrameworks.map(item => ({
        icon: item.name,
        label: item.displayable_name,
        value: item,
      })))
    }
  }, [applications.language_runtimes])

  useEffect(() => {
    fetchApplicationOptions()

    const installDependence = {
      label: 'Production',
      value: 1,
      install_dependencies_dev: false,
      install_dependencies_prod: true
    }

    setValue('install_dependence', installDependence)

    return () => resetOptions()
  }, [])

  return (<>
    <Text
      title={headerTitle}
      subTitle={headerSubTitle}
    />

    <Label
      key='programming_language_label'
      value='Stack'
      help
      helpValue={`
        A stack is a combination of software products and/or programming
        languages used to create a application.
      `}
    />
    <Controller
      as={<Select />}
      key='programming_language'
      name='programming_language'
      options={languagesAndFrameworks}
      defaultValue={null}
      error={errors?.programming_language}
      rules={{ required: true }}
      control={control}
    />

    <Label
      key='engine_version_label'
      value='Engine Version'
      help
      helpValue={`The engine version is the specific version of your stack which support your application.`}
    />
    <Controller
      as={<Select />}
      key='engine_version'
      name='engine_version'
      control={control}
      options={programmingLanguageSelected?.engine_versions || []}
      defaultValue={null}
      error={errors?.engine_version}
      rules={{ required: true }}
    />

    <Label
      key='install_dependence_label'
      value='Install for this environment dependencies of:'
    />
    <Controller
      as={<Select />}
      key='install_dependence'
      name='install_dependence'
      control={control}
      options={[
        { label: 'Production', value: 1, install_dependencies_dev: false, install_dependencies_prod: true },
        { label: 'Dev', value: 2, install_dependencies_dev: true, install_dependencies_prod: false },
        { label: 'Both', value: 3, install_dependencies_dev: true, install_dependencies_prod: true },
        { label: 'None', value: 4, install_dependencies_dev: false, install_dependencies_prod: false },
      ]}
      defaultValue={null}
      error={errors?.install_dependence}
      rules={{ required: true }}
    />
  </>)
}

StackStep.propTypes = {
  useFormContext: PropTypes.any,
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default StackStep
