import React, {
  useEffect,
  useState,
  useCallback,
  memo,
  Fragment
} from 'react'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'
import { useFormContext } from 'react-hook-form'

import iconLoader from '../../../../helpers/iconLoader'
import { getColor } from '../../../../app/helpers/theme'

import { Text } from '../../../../components/Forms'

import FirstCell from '../../../../app/components/core/ListTable/FirstCell'
import ListTable from '../../../../app/components/core/ListTable'
import MaterialCheckbox from '../../../../app/components/core/MaterialCheckbox'

import empty_servers from 'assets/images/servers_module.svg'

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
  Link,
  Grid,
} from './styled'

interface Application extends SdkModels.Application {
  last_deployments?: {
    live: SdkModels.Deployment
  }
}
interface DeployStepProps {
  openedApplication: Application;
}

interface ConfirmInformations {
  applicationWeb: boolean;
  applicationName: string;
  applicationDomainName?: string;
  environmentName: string;
  branch: string;
  commit: string;
  commitHash: string;
  commitUrl: string;
  commitedAt: string;
  responsibleByCommit: string;
}

interface ServerTableDataProps {
  id: number;
  name: {
    value: string;
    icon: string;
  }
}

const DeployStep = (props: DeployStepProps) => {
  const [confirmInformation, setConfirmInformations] = useState<ConfirmInformations>({
    applicationWeb: false,
    applicationDomainName: '',
    applicationName: '-',
    environmentName: '-',
    branch: '-',
    commit: '-',
    commitHash: '-',
    commitUrl: '-',
    commitedAt: '-',
    responsibleByCommit: '-'
  })
  const [allChecked, setAllChecked] = useState<boolean>(false)
  const [loadingTable, setLoadingTable] = useState<boolean>(false)
  const [tableData, setTableData] = useState<ServerTableDataProps[]>([])
  const [applicationLinkedServers, setApplicationLinkedServers] = useState<number[]>([])

  const { watch } = useFormContext()

  const watchBranchField = watch('branch')

  const handleTableRows = useCallback((servers: SdkModels.Server[]): void => {
    const applicationLinkedServers: number[] = servers.map((server: SdkModels.Server) => (server.id))
    const serversTableData = servers.map((server: SdkModels.Server) => ({
      id: server.id,
      name: {
        value: server.hostname,
        icon: 'server'
      }
    }))

    setAllChecked(true)
    setTableData(serversTableData)
    setApplicationLinkedServers(applicationLinkedServers)
    setLoadingTable(false)
  }, [])

  const formatCommitDate = useCallback(() => {
    return moment
      .utc(watchBranchField?.value.commit.committed_at)
      .local()
      .format('MMMM, DD, YYYY, HH:mm:ss')
  }, [watchBranchField?.value])

  const handleMountInformations = useCallback(() => {
    if (watchBranchField?.value) {
      const repositoryBranch = watchBranchField.value

      const commitedAt = formatCommitDate()
      const responsibleByCommit = repositoryBranch.commit.author_name
      const applicationWeb = props.openedApplication.type === SdkModels.ApplicationType.Web
      const applicationName = props.openedApplication.name
      const applicationDomainName = props.openedApplication.domain_name
      const environmentName = props.openedApplication?.environments[0]?.name

      setConfirmInformations({
        applicationWeb,
        applicationName,
        applicationDomainName,
        environmentName,
        branch: repositoryBranch.name,
        commit: repositoryBranch.commit.message,
        commitHash: repositoryBranch.commit.hash?.slice(0, 8),
        commitUrl: repositoryBranch.commit.url,
        commitedAt,
        responsibleByCommit
      })
    }
  }, [watchBranchField])

  const liveApplication = props.openedApplication?.last_deployments?.live
  const liveApplicationCommitHash = liveApplication?.commit?.hash
  const requestedCommitHash = watchBranchField?.value?.commit?.hash

  const isCommitHashesEquals = (liveCommitHash: string | undefined, requestedCommitHash: string | undefined) => {
    return liveCommitHash === requestedCommitHash
  }

  const columns = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: (data: any) => <FirstCell
        color={getColor('server')}
        icon={data.value.icon}
        value={data.value.value}
      />
    },
    {
      accessor: 'actions',
      Header: () => (
        <Grid key={'gridHeader'} header>
          <MaterialCheckbox
            id='header-checkbox'
            key='header-checkbox'
            onClick={() => { }}
            isChecked={allChecked}
            size='medium'
            error={null}
            disabled
          />
        </Grid>
      ),
      Cell: (data: any) => {
        const server = data.row.original

        return (
          <Grid key={data.row.index}>
            <MaterialCheckbox
              id={`row-checkbox${server.id}`}
              key={`row-checkbox${server.id}`}
              onClick={() => { }}
              isChecked={allChecked || applicationLinkedServers?.includes(server.id)}
              size='medium'
              error={null}
              disabled
            />
          </Grid>
        )
      }
    },
  ]

  useEffect(() => {
    if (props.openedApplication?.servers) {
      handleTableRows(props.openedApplication.servers)
    }
  }, [props.openedApplication])

  useEffect(() => {
    if (watchBranchField && props.openedApplication) {
      handleMountInformations()
    }
  }, [watchBranchField])

  return (
    <Fragment>
      <Text
        title='Ready to deploy?'
        subTitle={`
          Confirm the branch, commit and servers you want to deploy your Application.
          You can always click in the hyperlink of the commit for more information.
        `}
      />
      <ContentInformation>
        <ContentApplicationInformation>
          <ApplicationInformation>
            <ContentIcon backgroundColor={getColor('applications')}>
              {iconLoader('devices', 12)}
            </ContentIcon>
            <ContentValue>
              Application
              {' '}
              {
                confirmInformation.applicationWeb
                  ? <Link href={`http://${confirmInformation.applicationDomainName}`} target='_blank' rel="noreferrer noopener">
                    {confirmInformation.applicationName}
                  </Link>
                  : confirmInformation.applicationName
              }
            </ContentValue>
          </ApplicationInformation>
          <ApplicationInformation>
            <ContentIcon backgroundColor={getColor('environment')}>
              {iconLoader('cubes', 12)}
            </ContentIcon>
            <ContentValue>Environment: {confirmInformation.environmentName}</ContentValue>
          </ApplicationInformation>
        </ContentApplicationInformation>
        <ContentBranchInformation
          hasWarning={isCommitHashesEquals(liveApplicationCommitHash, requestedCommitHash)}
        >
          <BranchInformation>
            <ContentIcon
              backgroundColor={getColor('transparent')}
              color={getColor('gray')}
            >
              {iconLoader('branch', 13)}
            </ContentIcon>
            <BranchDescription>Branch: {confirmInformation.branch}</BranchDescription>
          </BranchInformation>
          <BranchInformation>
            <ContentIcon
              backgroundColor={getColor('transparent')}
              color={getColor('gray')}
            >
              {iconLoader('commit', 13)}
            </ContentIcon>
            <CommitDescription>
              Commit: <Link
                href={`${confirmInformation.commitUrl}`}
                target='_blank'
                rel="noreferrer noopener"
              >
                ({confirmInformation.commitHash})
              </Link>
              {' '}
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
              Commited at: {confirmInformation.commitedAt}{' . '}
              By: {confirmInformation.responsibleByCommit}
            </CommitedAtDescription>
          </BranchInformation>
          {isCommitHashesEquals(liveApplicationCommitHash, requestedCommitHash) &&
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
          }
        </ContentBranchInformation>
      </ContentInformation>
      <ListTable
        columns={columns}
        data={tableData}
        hoverColor='#f8f9ff'
        smallContainer
        loading={loadingTable}
        emptyTableMessage='Loading servers of the application'
        skeletonImage={empty_servers}
      />
    </Fragment>
  )
}

export default memo(DeployStep)
