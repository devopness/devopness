import React, { useMemo, useState, useEffect } from 'react'

import { navigate } from '@reach/router'

import empty_environments from 'assets/images/environments_module.svg'

import Button from '../../../components/Button'
import ListTable from 'app/components/core/ListTable'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import MaterialCheckbox from 'app/components/core/MaterialCheckbox'
import Tooltip from 'app/components/core/Tooltip'

import { getColor } from 'app/helpers/theme'

import { useEnvironments } from 'app/redux/environments'
import { useProjects } from 'app/redux/projects'

import {
  Grid,
  ButtonsContainer,
  CircleText,
  BoxList,
  BoxItem
} from './styled'

const LinkServersTable = () => {
  const [tableServers, setTableServers] = useState([])
  const [tableServersOriginal, setTableServersOriginal] = useState([])
  const [listOfProjectServersIndexes, setListOfProjectServersIndexes] = useState([])
  const [listOfNewServersToLink, setListOfNewServersToLink] = useState([])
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

  const getListOfLinkedServers = (servers) => {
    return servers
      .filter(server => (server.linked === true))
      .map(server => (server.id))
  }

  const handleCheckboxFather = () => {
    const allServersChecked = !allChecked

    const newServersToLink = tableServers.map(server => ({ ...server, linked: allServersChecked }))

    let newTableServers = allServersChecked ? newServersToLink : tableServersOriginal

    setAllChecked(allServersChecked)
    setListOfNewServersToLink(getListOfLinkedServers(newTableServers))
    setTableServers(newTableServers)
  }

  const handleCheckboxRow = (id) => {
    const newServers = tableServers.map(server => {
      return (server.id === id) ? { ...server, linked: !server.linked } : server
    })

    setTableServers(newServers)
    handleChanges(id)
  }

  const handleChanges = (id) => {
    const serverChecked = listOfNewServersToLink.indexOf(id) !== -1

    if (serverChecked) {
      const listWithRemovedId = listOfNewServersToLink.filter(server => (server !== id))
      setListOfNewServersToLink(listWithRemovedId)
    } else {
      setListOfNewServersToLink([...listOfNewServersToLink, id])
    }
  }

  const handleCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/environments/`)
  }

  const handleSubmit = () => {
    const linkedServers = tableServers
      .filter(server => (server.linked === true))
      .map(server => (server.id))

    const { data: { id, name } } = openedEnvironment
    const submitData = {
      'id': id,
      'name': name,
      'servers': linkedServers
    }

    linkServers(id, submitData)
    setCreateLoading(true)
  }

  const handleServers = (servers) => {
    const serversLinkedData = servers
      .filter(server => (server.linked))
      .map(server => (server.id))

    setListOfProjectServersIndexes(servers?.map(server => (server.id)))
    setListOfNewServersToLink(serversLinkedData)
  }

  const getServerLinkedEnvironment = (serverId, environments) => {
    if (environments !== null) {
      const environmentsData = environments
        .filter(environmentData => {
          const environment = environmentData.servers.find(server => (server.id === serverId))
          return environment
        })
        .map(environment => ({
          id: environment?.id,
          name: environment?.name,
          type: environment?.type,
          servers: environment?.servers?.map(server => (server?.id)),
        }))

      return environmentsData
    }
  }

  const handleTableServers = (projectServers, openedEnvironmentData, environments) => {
    if (projectServers && openedEnvironmentData?.servers) {
      const linkedServersID = openedEnvironmentData.servers?.map(server => (server.id))

      const tableServers = projectServers?.map(server => ({
        provider: 'Self-hosting',
        name: server.hostname,
        ip: server.ip_address,
        id: server.id,
        ssh_port: server.ssh_port,
        environments: getServerLinkedEnvironment(server.id, environments),
        linked: linkedServersID?.includes(server.id),
      }))

      handleServers(tableServers)
      setTableServersOriginal(tableServers)
      setTableServers(tableServers)
    }
  }

  const loadingData = (tableServers && tableServers.length > 0) || false
  const data = loadingData ? tableServers : []

  const actions = data => (
    <Grid>
      <MaterialCheckbox
        key={data.row.id}
        isChecked={data.row.original.linked}
        onClick={() => handleCheckboxRow(data.row.original.id)}
        disabled={createLoading}
      />
    </Grid>
  )

  const setTooltipOfText = (data) => (<Tooltip
    title={data.value}
    onlyWithEllipsisPoints
  >
    {data.value}
  </Tooltip>)

  const setCustomTooltip = (data) => {
    const listItems = data.value.map(({ type, name }) => (`${name} [${type}]`))

    const tooltipHtml = <BoxList>
      { listItems.map((item, index) => (<BoxItem key={index}>{item}</BoxItem>)) }
    </BoxList>

    return (<Tooltip
      title={tooltipHtml}
      disabled={!listItems.length}
      styles={{
        backgroundColor: getColor('environment'),
        color: getColor('white'),
      }}
    >
      <CircleText>{listItems.length}</CircleText>
    </Tooltip>)
  }

  const columns = [
    {
      accessor: 'provider',
      Header: 'PROVIDER',
      Cell: data => <FirstCell
        key={data.row.id}
        color={getColor('server')}
        icon={'server'}
        value={setTooltipOfText(data)}
      />
    },
    { accessor: 'name', Header: 'NAME', Cell: data => setTooltipOfText(data) },
    { accessor: 'ip', Header: 'IP ADDRESS', Cell: data => setTooltipOfText(data) },
    { accessor: 'ssh_port', Header: 'SSH PORT', Cell: data => setTooltipOfText(data) },
    { accessor: 'environments', Header: 'ENVIRONMENTS', Cell: data => setCustomTooltip(data) },
    {
      accessor: 'action',
      Header: <Grid header>
        <MaterialCheckbox
          isChecked={allChecked}
          onClick={() => handleCheckboxFather()}
          stroke
          disabled={createLoading}
        />
      </Grid>,
      Cell: data => actions(data)
    },
  ]

  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  useEffect(() => {
    const isSameSize = listOfProjectServersIndexes.length === listOfNewServersToLink.length
    const savedServersIndex = getListOfLinkedServers(tableServersOriginal)

    const getDiff = savedServersIndex.length !== listOfNewServersToLink.length

    setAllChecked(isSameSize)
    setHasChange(getDiff)
  }, [
    listOfProjectServersIndexes,
    listOfNewServersToLink
  ])

  useMemo(() => {
    if (openedEnvironment?.data !== null && environments?.data !== null) {
      if (openedProject?.servers !== null) {
        handleTableServers(openedProject.servers, openedEnvironment.data, environments.data)
      }
    }
  }, [
    openedProject.servers,
    openedEnvironment.data,
    environments.data
  ])

  useEffect(() => {
    if (environments.success) {
      const environmentId = Number(getParameter('/environments/[0-9]+'))
      fetchEnvironmentsById(environmentId)
    }

    setCreateLoading(false)
  }, [
    environments.error,
    environments.success
  ])

  useEffect(() => {
    resetEnvironmentData()
    const environmentId = Number(getParameter('/environments/[0-9]+'))
    fetchEnvironmentsById(environmentId)
    fetchEnvironmentsByProjectId()
  }, [])

  return (
    <>
      <ListTable
        columns={columns}
        data={data}
        loading={!loadingData}
        color={getColor('environment')}
        hoverColor={getColor('lightEnvironment')}
        skeletonImage={empty_environments}
      />
      <ButtonsContainer>
        <Button
          buttonType='outlinedSecondary'
          disabled={createLoading}
          onClick={handleCancel}
        >CANCEL</Button>
        <Button
          disabled={!hasChange || createLoading}
          onClick={handleSubmit}
          loading={createLoading}
        >
          { (createLoading ? 'CONFIRMING' : 'CONFIRM') }
        </Button>
      </ButtonsContainer>
    </>
  )
}

export default LinkServersTable
