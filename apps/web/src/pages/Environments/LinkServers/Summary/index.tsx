import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import empty_environments from 'assets/images/environments_module.svg'

import Button, { ButtonType } from '../../../../components/Button'
import ListTable from '../../../../app/components/core/ListTable'
import FirstCell from '../../../../app/components/core/ListTable/FirstCell'
import MaterialCheckbox from '../../../../app/components/core/MaterialCheckbox'
import Tooltip from '../../../../app/components/core/Tooltip'

import { getColor } from '../../../../app/helpers/theme'

import { useEnvironments } from '../../../../redux/environments'
import { useProjects } from '../../../../app/redux/projects'

import {
  Container,
  Grid,
  ButtonsContainer,
  CircleText,
  BoxList,
  BoxItem
} from './styled'

type EnvironmentLinkItem = {
  id: number;
  name: string;
  type: SdkModels.EnvironmentType;
  servers?: number[];
}

type TableProps = {
  id: number;
  provider: string;
  name: string;
  ip: string;
  ssh_port: number;
  environments: EnvironmentLinkItem[];
  linked: boolean;
}

const Summary = () => {
  const [tableData, setTableData] = useState<TableProps[]>([])
  const [loadData, setLoadData] = useState(true)
  const [savedLinkedServers, setSavedLinkedServers] = useState<TableProps[]>([])
  const [listOfProjectServersIndexes, setListOfProjectServersIndexes] = useState<number[]>([])
  const [listOfNewServersToLink, setListOfNewServersToLink] = useState<number[]>([])
  const [allChecked, setAllChecked] = useState(false)
  const [hasChange, setHasChange] = useState(false)
  const [createLoading, setCreateLoading] = useState(false)

  const { openedProject } = useProjects()

  const {
    environments,
    openedEnvironment,
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    resetEnvironmentData,
    linkServers
  } = useEnvironments()

  const handleGetIndexListOfLinkedServerIndexes = (servers: any[]): number[] => {
    return servers
      .filter(server => (server.linked === true))
      .map(server => (server.id))
  }

  const handleGetParameter = (entryPoint: string): string => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const handleGetServerLinkedEnvironment = (
    serverId: number,
    environments: SdkModels.Environment[]
  ): EnvironmentLinkItem[] => {
    const environmentsData = environments
      .filter(environmentData => {
        const environment = environmentData.servers?.find(server => (server.id === serverId))
        return environment
      })
      .map(environment => ({
        id: environment.id,
        name: environment.name,
        type: environment.type,
        servers: environment.servers?.map(server => (server.id)),
      }))

    return environmentsData
  }

  const handleTableServers = (
    openedProjectServers: SdkModels.Server[],
    openedEnvironment: SdkModels.Environment,
    environments: SdkModels.Environment[]
  ) => {
    const linkedServersId = openedEnvironment.servers?.map(server => (server.id)) || []

    const tableServers = openedProjectServers.map(server => {
      return {
        id: server.id,
        provider: 'Self-hosting',
        name: server.hostname,
        ip: server.ip_address,
        ssh_port: server.ssh_port,
        environments: handleGetServerLinkedEnvironment(server.id, environments),
        linked: linkedServersId.includes(server.id),
      }
    })

    setListOfProjectServersIndexes(tableServers.map(server => (server.id)))

    const serversLinkedData = tableServers
      .filter(server => (server.linked))
      .map(server => (server.id))

    setListOfNewServersToLink(serversLinkedData)

    setSavedLinkedServers(tableServers)
    setTableData(tableServers)
    setLoadData(false)
  }

  const handleCheckDifferenceBetweenLists = (firstList: number[], secondList: number[]): boolean => {
    const firstListDifferences = firstList.filter((value) => !secondList.includes(value))
    const secondListDifferences = secondList.filter((value) => !firstList.includes(value))

    const differences = [...firstListDifferences, ...secondListDifferences]
    return differences.length > 0
  }

  const handleCancel = (event: any) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.data?.id}/environments/`)
  }

  const handleSubmit = () => {
    if (openedEnvironment.data) {
      const linkedServers = tableData
        .filter(server => (server.linked === true))
        .map(server => (server.id))

      const submitData = {
        id: openedEnvironment.data.id,
        name: openedEnvironment.data.name,
        servers: linkedServers
      }

      linkServers(openedEnvironment.data.id, submitData)
      setCreateLoading(true)
    }
  }

  const setTooltipOfText = (value: any) => (
    <Tooltip
      title={value}
      onlyWithEllipsisPoints
      styles={null}
      disabled={false}
      simpleText={false}
    >
      {value}
    </Tooltip>
  )

  const setCustomTooltip = (listItems: string[]) => {
    const tooltipHtml = <BoxList>
      {
        listItems.map((item, index: number) => (<BoxItem key={index}>{item}</BoxItem>))
      }
    </BoxList>

    return (
      <Tooltip
        title={tooltipHtml}
        disabled={!listItems.length}
        styles={{
          backgroundColor: getColor('environment'),
          color: getColor('white'),
        }}
        simpleText={false}
        onlyWithEllipsisPoints={false}
      >
        <CircleText>{listItems.length}</CircleText>
      </Tooltip>
    )
  }

  const handleStrokeCheckbox = () => {
    const newLinkedServers = tableData.map(server => ({
      ...server,
      linked: !allChecked
    }))

    const listOfNewLinkedServers = !allChecked ? newLinkedServers : savedLinkedServers
    const indexListOfLinkedServerIndexes = handleGetIndexListOfLinkedServerIndexes(listOfNewLinkedServers)

    setTableData(listOfNewLinkedServers)
    setListOfNewServersToLink(indexListOfLinkedServerIndexes)

    setAllChecked(allChecked => !allChecked)
  }

  const handleCheckboxRow = (checkedServerId: number) => {
    const newServers = tableData.map(server => {
      if (server.id === checkedServerId) {
        return {
          ...server,
          linked: !server.linked
        }
      } else {
        return server
      }
    })

    setTableData(newServers)
    handleListOfNewServersToLink(checkedServerId)
  }

  const handleListOfNewServersToLink = (checkedServerId: number) => {
    const isServerChecked = listOfNewServersToLink.includes(checkedServerId)

    if (isServerChecked) {
      const newList = listOfNewServersToLink.filter(serverId => (serverId !== checkedServerId))
      setListOfNewServersToLink(newList)
    } else {
      setListOfNewServersToLink([...listOfNewServersToLink, checkedServerId])
    }
  }

  useEffect(() => {
    if (environments.success) {
      const environmentId = Number(handleGetParameter('/environments/[0-9]+'))
      fetchEnvironmentsById(environmentId)
    }

    setCreateLoading(false)
  }, [
    environments.error,
    environments.success
  ])

  useEffect(() => {
    const savedServersIndex = handleGetIndexListOfLinkedServerIndexes(savedLinkedServers)

    const isSameSize = listOfProjectServersIndexes.length === listOfNewServersToLink.length
    const isDifferent = handleCheckDifferenceBetweenLists(listOfNewServersToLink, savedServersIndex)

    setAllChecked(isSameSize)

    if (listOfNewServersToLink.length) {
      setHasChange(isDifferent)
    } else {
      setHasChange(false)
    }
  }, [listOfProjectServersIndexes, listOfNewServersToLink])

  useEffect(() => {
    if (openedProject.data) {
      if (openedEnvironment.data && environments.data) {
        handleTableServers(openedProject.data?.servers, openedEnvironment.data, environments.data)
        setLoadData(false)
      }
    }
  }, [
    openedProject.data,
    openedEnvironment.data,
    environments.data
  ])

  useEffect(() => {
    resetEnvironmentData()

    const environmentId = Number(handleGetParameter('/environments/[0-9]+'))
    fetchEnvironmentsById(environmentId)
    fetchEnvironmentsByProjectId()

    setLoadData(true)
  }, [])

  const columns = [
    {
      accessor: 'provider',
      Header: 'Provider',
      Cell: (data: any) => <FirstCell
        key={data.row.id}
        color={getColor('server')}
        icon={'server'}
        value={setTooltipOfText(data.value)}
      />
    },
    { accessor: 'name', Header: 'Name', Cell: (data: any) => setTooltipOfText(data.value) },
    { accessor: 'ip', Header: 'Ip address', Cell: (data: any) => setTooltipOfText(data.value) },
    { accessor: 'ssh_port', Header: 'Ssh port', Cell: (data: any) => setTooltipOfText(data.value) },
    {
      accessor: 'environments',
      Header: 'Environments',
      Cell: (data: any) => {
        const listEnvironments: SdkModels.Environment[] = data.value

        const listItems = listEnvironments.map((environment) => {
          return `${environment.name} [${environment.type}]`
        })

        return setCustomTooltip(listItems)
      }
    },
    {
      accessor: 'action',
      Header: <Grid key='grid-content-header' header>
        <MaterialCheckbox
          key='checkbox-stroke-header'
          isChecked={allChecked}
          onClick={() => handleStrokeCheckbox()}
          disabled={createLoading}
          stroke
          error={false}
          size='medium'
        />
      </Grid>,
      Cell: (data: any) => (
        <Grid key={`grid-content${data.row.id}`}>
          <MaterialCheckbox
            key={`checkbox-row${data.row.original.id}`}
            isChecked={data.row.original.linked}
            onClick={() => handleCheckboxRow(data.row.original.id)}
            disabled={createLoading}
            stroke={false}
            error={false}
            size='medium'
          />
        </Grid>
      )
    }
  ]

  return (
    <Container>
      <ListTable
        columns={columns}
        data={tableData}
        loading={loadData}
        color={getColor('environment')}
        hoverColor={getColor('lightEnvironment')}
        skeletonImage={empty_environments}
      />
      <ButtonsContainer>
        <Button
          buttonType={ButtonType.OutlinedSecondary}
          disabled={createLoading}
          onClick={handleCancel}
        >CANCEL</Button>
        <Button
          disabled={!hasChange || createLoading}
          onClick={handleSubmit}
          loading={createLoading}
        >
          {(createLoading ? 'CONFIRMING' : 'CONFIRM')}
        </Button>
      </ButtonsContainer>
    </Container>
  )
}

export default Summary
