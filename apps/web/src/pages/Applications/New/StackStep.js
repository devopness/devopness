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

  const handleFormatLanguageRuntimes = (languagesRuntimes) => {
    const formatSelectOptionsEngine = (engines) => {
      if (engines && engines.length) {
        return engines.map(engine => ({ label: engine.version, value: engine.version }))
      } else {
        return [{ label: 'None', value: 'none' }]
      }
    }

    const resultData = languagesRuntimes.map(languageData => ({
      language: {
        displayable_name: languageData.displayable_name,
        name: languageData.name,
        engine_versions: formatSelectOptionsEngine(languageData.engine_versions),
        language: languageData.name,
        framework: 'none',
      },
      frameworks: languageData.frameworks
        .filter(frameworkData => (frameworkData.name !== 'none'))
        .map(frameworkData => ({
          displayable_name: `${languageData.displayable_name} / ${frameworkData.displayable_name}`,
          name: frameworkData.name,
          engine_versions: formatSelectOptionsEngine(languageData.engine_versions),
          language: languageData.name,
          framework: frameworkData.name,
        }))
    }))

    return handleJoinLanguagesAndFrameworks(resultData)
  }

  useEffect(() => {
    if (watchProgrammingLanguage) {
      setValue('engine_version', null)
      setProgrammingLanguageSelected(watchProgrammingLanguage.value)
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
      options={programmingLanguageSelected?.engine_versions || []}
      error={errors?.engine_version}
      rules={{ required: true }}
      control={control}
    />

    <Label
      key='install_dependence_label'
      value='Install for this environment dependencies of:'
    />
    <Controller
      as={<Select />}
      key='install_dependence'
      name='install_dependence'

      options={[
        { label: 'Production', value: 1, install_dependencies_dev: false, install_dependencies_prod: true },
        { label: 'Dev', value: 2, install_dependencies_dev: true, install_dependencies_prod: false },
        { label: 'Both', value: 3, install_dependencies_dev: true, install_dependencies_prod: true },
        { label: 'None', value: 4, install_dependencies_dev: false, install_dependencies_prod: false },
      ]}
      error={errors?.install_dependence}
      rules={{ required: true }}
      control={control}
    />
  </>)
}

StackStep.propTypes = {
  useFormContext: PropTypes.any,
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default StackStep
