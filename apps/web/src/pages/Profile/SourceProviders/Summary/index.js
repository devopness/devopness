import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'

import empty_source_providers from 'assets/images/source_providers_module.svg'

import { useProviders } from 'app/redux/providers'

import Button from '../../../../components/Buttons'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'

import { getColor } from 'app/helpers/theme'

import { ActionsContainer } from './styled'

const SourceProvidersSummary = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState([])

  const { providers, fetchProviders, fetchProviderLink } = useProviders()

  const handleColorsAndIconToProvider = (data) => {
    const providerName = data.value.toLowerCase()
    const modelResponse = {
      icon: providerName,
      color: getColor('provider')
    }

    switch (providerName) {
      case 'github':
        modelResponse.icon = 'github_white'
        modelResponse.color = getColor('provider_gitHub')
        break
      case 'gitlab':
        modelResponse.icon = 'gitlab'
        modelResponse.color = getColor('provider_gitLab')
        break
      case 'bitbucket':
        modelResponse.icon = 'bitbucket_white'
        modelResponse.color = getColor('provider_bitbucket')
        break
    }

    return modelResponse
  }

  const columns = [
    {
      accessor: 'provider',
      Header: 'Provider',
      Cell: data => {
        const { color, icon } = handleColorsAndIconToProvider(data)
        return <FirstCell
          color={color}
          icon={icon}
          value={data.value}
        />
      }
    },
    {
      accessor: 'provider_user_nickname',
      Header: 'Account',
      Cell: data => data.value
    },
    {
      accessor: 'action',
      Header: '',
      Cell: data => actions(data)
    },
  ]

  const actions = (data) => {
    const { row } = data
    return (
      <ActionsContainer key={row.id} >
        <Button
          typeSize={'medium'}
          buttonType='outlinedSecondary'
          onClick={() => navigate(`${row.original.id}/`)}
        >
          Details
        </Button>
      </ActionsContainer>
    )
  }

  useEffect(() => {
    setTableData(providers.data)
  }, [providers.data])

  useEffect(() => {
    setLoadData(providers.loading)
  }, [providers.loading])

  useEffect(() => {
    fetchProviders()
    fetchProviderLink()
  }, [])

  return (
    <>
      <ListTable
        columns={columns}
        data={tableData || []}
        buttons
        loading={loadData}
        color={getColor('provider')}
        hoverColor={getColor('lightProvider')}
        skeletonImage={empty_source_providers}
      />
    </>
  )
}

export default SourceProvidersSummary
