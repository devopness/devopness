import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'

import empty_source_providers from 'assets/images/source_providers_module.svg'

import { useSourceProviders } from '../../../../redux/source-providers'

import Button, { ButtonType } from '../../../../components/Button'
import FirstCell from '../../../../app/components/core/ListTable/FirstCell'
import ListTable from '../../../../app/components/core/ListTable'

import { getColor } from '../../../../app/helpers/theme'

import { ActionsContainer } from './styled'

const SourceProvidersSummary = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState<SdkModels.SourceProvider[]>([])

  const { providers, fetchProviders, fetchProviderLink } = useSourceProviders()

  const handleColorsAndIconToProvider = (data: any) => {
    const providerName = data.value.toLowerCase()
    const modelResponse: Record<string, string> = {
      icon: providerName,
      color: getColor('provider')
    }

    switch (providerName) {
      case 'github':
        modelResponse.icon = 'github'
        modelResponse.color = getColor('transparent')
        break
      case 'gitlab':
        modelResponse.icon = 'gitlab'
        modelResponse.color = getColor('transparent')
        break
      case 'bitbucket':
        modelResponse.icon = 'bitbucket'
        modelResponse.color = getColor('transparent')
        break
    }

    return modelResponse
  }

  const columns = [
    {
      accessor: 'provider_human_readable',
      Header: 'Provider',
      Cell: (data: any) => {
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
      Cell: (data: any) => data.value
    },
    {
      accessor: 'action',
      Header: '',
      Cell: (data: any) => actions(data)
    },
  ]

  const actions = (data: any) => {
    const { row } = data
    return (
      <ActionsContainer key={row.id} >
        <Button
          typeSize={'medium'}
          buttonType={ButtonType.OutlinedSecondary}
          onClick={() => navigate(`${row.original.id}/`)}
        >
          Details
        </Button>
      </ActionsContainer>
    )
  }

  useEffect(() => {
    if (providers.data) {
      setTableData(providers.data)
      setLoadData(false)
    }
  }, [providers.data])

  // useEffect(() => {
  //   setLoadData(providers.loading)
  // }, [providers.loading])

  useEffect(() => {
    fetchProviders()
    fetchProviderLink()
    setLoadData(true)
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
