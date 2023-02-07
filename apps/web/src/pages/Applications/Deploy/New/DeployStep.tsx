import React, { useEffect, useState, useCallback, memo, Fragment } from 'react'
import { useFormContext } from 'react-hook-form'
import { Column, RowOriginalProps } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import {
  ContentInformation,
  ContentApplicationInformation,
  ApplicationInformation,
  ContentIcon,
  ContentValue,
  ContentBranchInformation,
  BranchInformation,
  BranchInformationAlert,
  BranchDescription,
  CommitDescription,
  CommitedAtDescription,
  Grid,
} from './styled'
import { useApplications } from 'src/app/redux/applications'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import { Text } from 'src/components/Forms'
import Link from 'src/components/Link'
import MaterialCheckbox from 'src/components/MaterialCheckbox'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import { getImageAssetURLFor } from 'src/helpers/assets'
import iconLoader, { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

interface ConfirmInformations {
  applicationWeb: boolean
  applicationName: string
  applicationDomainName?: string
  environmentName: string
  branch: string
  commit: string
  commitHash: string
  commitUrl: string
  commitedAt: string
  responsibleByCommit: string
  pipeline: string
}

interface ServerTableDataProps {
  id: number
  name: {
    value: string
    icon: string
  }
  actions?: any
}

const formatCommitDate = (committedAt: string) => {
  if (!committedAt) {
    return '-'
  }

  return moment.utc(committedAt).local().format('MMMM, DD, YYYY, HH:mm:ss')
}

const DeployStep = () => {
  const [confirmInformation, setConfirmInformations] =
    useState<ConfirmInformations>({
      applicationWeb: false,
      applicationDomainName: '',
      applicationName: '-',
      environmentName: '-',
      branch: '-',
      commit: '-',
      commitHash: '-',
      commitUrl: '-',
      commitedAt: '-',
      responsibleByCommit: '-',
      pipeline: '-',
    })
  const [tableData, setTableData] = useState<ServerTableDataProps[]>([])
  const [allChecked, setAllChecked] = useState<boolean>(false)
  const [loadingTable, setLoadingTable] = useState<boolean>(false)
  const [applicationLinkedServers, setApplicationLinkedServers] = useState<
    number[]
  >([])
  const [commitHash, setCommitHash] = useState({
    liveApplicationCommitHash: null,
    requestedCommitHash: null,
  })

  const { watch } = useFormContext()
  const { openedApplication } = useApplications()

  const watchBranchField = watch('branch')
  const watchPipelineField = watch('pipeline')

  const handleTableRows = useCallback(
    (servers: SdkModels.Server[]): void => {
      const applicationLinkedServers: number[] = servers.map(
        (server) => server.id
      )
      const serversTableData = servers.map((server: SdkModels.Server) => ({
        id: server.id,
        name: {
          value: server.hostname,
          icon: 'server',
        },
      }))

      setAllChecked(true)
      setTableData(serversTableData)
      setApplicationLinkedServers(applicationLinkedServers)
      setLoadingTable(false)
    },
    [setAllChecked, setTableData, setApplicationLinkedServers, setLoadingTable]
  )

  const handleMountInformations = useCallback(
    (application: SdkModels.Application) => {
      if (watchBranchField && Object.keys(watchBranchField).includes('value')) {
        const repositoryBranch = watchBranchField.value

        const applicationWeb =
          application.type === SdkModels.ApplicationType.Web
        const applicationName = application.name
        const applicationDomainName = application.domain_name
        const environmentName = application?.environment?.name || ''
        const responsibleByCommit = repositoryBranch.commit.author_name
        const commitedAt = formatCommitDate(
          repositoryBranch.commit.committed_at
        )
        let pipeline = '-'

        if (
          watchPipelineField &&
          Object.keys(watchPipelineField).includes('value')
        ) {
          pipeline = watchPipelineField.value?.name
        }

        setConfirmInformations({
          applicationWeb,
          applicationName,
          applicationDomainName,
          environmentName,
          commitedAt,
          responsibleByCommit,
          branch: repositoryBranch.name,
          commit: repositoryBranch.commit.message,
          commitHash: repositoryBranch.commit.hash.slice(0, 8),
          commitUrl: repositoryBranch.commit.url,
          pipeline,
        })
      }
    },
    [watchBranchField, watchPipelineField]
  )

  const isCommitHashesEquals = (
    liveCommitHash: string | null,
    requestedCommitHash: string | null
  ) => {
    if (liveCommitHash && requestedCommitHash) {
      return liveCommitHash === requestedCommitHash
    }
    return false
  }

  const columns: Column<ServerTableDataProps>[] = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: (data) => (
        <CellWrapper
          iconBackgroundColor={getColor('server')}
          icon={data.row.original.name.icon as IconType}
          value={data.row.original.name.value}
        />
      ),
    },
    {
      accessor: 'actions',
      Header: () => (
        <Grid key={'gridHeader'} header>
          <MaterialCheckbox
            id="header-checkbox"
            key="header-checkbox"
            isChecked={allChecked}
            size="medium"
            error={null}
            disabled
          />
        </Grid>
      ),
      Cell: (data) => {
        const server: RowOriginalProps<ServerTableDataProps> = data.row.original

        return (
          <Grid key={data.row.index}>
            <MaterialCheckbox
              id={`row-checkbox${server.id}`}
              key={`row-checkbox${server.id}`}
              isChecked={
                allChecked || applicationLinkedServers?.includes(server.id)
              }
              size="medium"
              error={null}
              disabled
            />
          </Grid>
        )
      },
    },
  ]

  useEffect(() => {
    if (openedApplication.data && openedApplication.data?.servers) {
      handleTableRows(openedApplication.data.servers)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openedApplication.data])

  useEffect(() => {
    if (openedApplication.data && watchBranchField) {
      handleMountInformations(openedApplication.data)

      if (openedApplication.data?.last_deployments?.live) {
        let liveApplication = openedApplication.data.last_deployments.live

        if (liveApplication?.action_data?.commit?.hash) {
          if (watchBranchField?.hasOwnProperty('value')) {
            setCommitHash({
              liveApplicationCommitHash:
                liveApplication.action_data.commit.hash,
              requestedCommitHash: watchBranchField.value.commit.hash,
            })
          }
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openedApplication.data, watchBranchField, watchPipelineField])

  return (
    <Fragment>
      <Text
        title="Ready to deploy?"
        subTitle={`
        Confirm the branch, pipeline, commit and servers you want  to deploy your Application. You can always click in the hyperlink of the commit for more information.
        `}
      />
      <ContentInformation>
        <ContentApplicationInformation>
          <ApplicationInformation>
            <ContentIcon backgroundColor={getColor('applications')}>
              {iconLoader('devices', 12)}
            </ContentIcon>
            <ContentValue>
              Application{' '}
              {confirmInformation.applicationWeb ? (
                <Link
                  isExternalUrl
                  target="_blank"
                  to={`http://${confirmInformation.applicationDomainName}`}
                  rel="noreferrer noopener"
                >
                  {confirmInformation.applicationName}
                </Link>
              ) : (
                confirmInformation.applicationName
              )}
            </ContentValue>
          </ApplicationInformation>
          <ApplicationInformation>
            <ContentIcon backgroundColor={getColor('environment')}>
              {iconLoader('cubes', 12)}
            </ContentIcon>
            <ContentValue>
              Environment: {confirmInformation.environmentName}
            </ContentValue>
          </ApplicationInformation>
        </ContentApplicationInformation>
        <ContentBranchInformation
          hasWarning={isCommitHashesEquals(
            commitHash.liveApplicationCommitHash,
            commitHash.requestedCommitHash
          )}
        >
          <BranchInformation>
            <ContentIcon
              backgroundColor={getColor('transparent')}
              color={getColor('gray')}
            >
              {iconLoader('branch', 13)}
            </ContentIcon>
            <BranchDescription>
              Branch: {confirmInformation.branch} / Pipeline:{' '}
              {confirmInformation.pipeline}
            </BranchDescription>
          </BranchInformation>
          <BranchInformation>
            <ContentIcon
              backgroundColor={getColor('transparent')}
              color={getColor('gray')}
            >
              {iconLoader('commit', 13)}
            </ContentIcon>
            <CommitDescription>
              Commit:{' '}
              <Link
                isExternalUrl
                target="_blank"
                to={`${confirmInformation.commitUrl}`}
                rel="noreferrer noopener"
              >
                ({confirmInformation.commitHash})
              </Link>{' '}
              {confirmInformation.commit}
            </CommitDescription>
          </BranchInformation>
          <BranchInformation>
            <ContentIcon
              backgroundColor={getColor('transparent')}
              color={getColor('gray')}
            >
              {iconLoader('user', 16)}
            </ContentIcon>
            <CommitedAtDescription>
              Commited at: {confirmInformation.commitedAt}
              {' . '}
              By: {confirmInformation.responsibleByCommit}
            </CommitedAtDescription>
          </BranchInformation>
          {isCommitHashesEquals(
            commitHash.liveApplicationCommitHash,
            commitHash.requestedCommitHash
          ) && (
            <BranchInformationAlert>
              <ContentIcon
                backgroundColor={getColor('transparent')}
                color={getColor('progress50')}
              >
                {iconLoader('warning', 13)}
              </ContentIcon>
              <CommitDescription>
                This commit is already included in your last successful deploy.
              </CommitDescription>
            </BranchInformationAlert>
          )}
        </ContentBranchInformation>
      </ContentInformation>
      <TableWrapper
        isLoading={loadingTable}
        loadingTableCells={loadingTableCells.application_deploy}
        isEmpty={!loadingTable && !tableData?.length}
        emptyData={{
          image: EMPTY_SERVERS,
          message: 'Loading servers of the application',
          smallContainer: true,
        }}
      >
        <Table<ServerTableDataProps>
          columns={columns}
          data={tableData}
          hoverColor={getColor('background')}
          smallContainer
        />
      </TableWrapper>
    </Fragment>
  )
}

export default memo(DeployStep)
