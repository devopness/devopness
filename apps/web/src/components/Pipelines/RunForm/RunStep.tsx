import { Label, Text, TextArea } from '@components/Forms'
import ReviewBoxComponent from '@components/Forms/ReviewBox'
import ReviewContentComponent from '@components/Forms/ReviewBox/ReviewContent'
import NavigationLink from '@components/NavigationLink'
import Table from '@components/Table'
import type { SdkModels } from '@devopness/sdk-js'
import { Alert } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { Controller, useFormContext } from 'react-hook-form'
import type { UnpackNestedValue } from 'react-hook-form'
import TableWrapper from 'src/common/TableWrapper'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { getResourceCardAvatar } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import {
  ResourceName,
  ResourceProvider,
} from 'src/components/ResourcesSummary/utils'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { joinPaths } from 'src/utils/joinPaths'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

import type { RunPipelineFormData } from '.'
import {
  BranchInformationAlert,
  CommitDescription,
  CommitedAtDescription,
  ContentIcon,
} from './styled'
import { getOperationSubtitle, getOperationWarning } from './utils'

type RunStepProps = {
  environmentUrl: '/projects/:projectId/environments/:environmentId'
  formTitlePrefix: string
  lastDeployedCommit?: Pick<SdkModels.ActionDeploymentCommit, 'hash'>
  supportsTriggerComment: boolean
  operationName: string
  resourceName: string
  resourceTypePlural: string | undefined
}

function RunStep({
  environmentUrl,
  formTitlePrefix,
  lastDeployedCommit,
  supportsTriggerComment,
  resourceName,
  operationName,
  resourceTypePlural,
}: RunStepProps) {
  const isMobile = useMediaQuery('(max-width:768px)')
  const { control, formState } = useFormContext<RunPipelineFormData>()
  const {
    source_type: sourceTypeField,
    source_ref: sourceRefField,
    targets,
  } = useFormValues<Partial<UnpackNestedValue<RunPipelineFormData>>>()
  const shouldShowTriggerCommentField = supportsTriggerComment

  const sourceTypeName = sourceTypeField?.label
  const sourceTypeValue = sourceTypeField?.value
  const sourceRefName =
    typeof sourceRefField === 'object'
      ? sourceRefField?.value.name
      : sourceRefField
  const sourceRefCommit =
    isDefined(sourceRefField) && typeof sourceRefField === 'object'
      ? 'commit' in sourceRefField.value
        ? (sourceRefField.value.commit as SdkModels.RepositoryTagCommit &
            Partial<
              Omit<SdkModels.Commit, keyof SdkModels.RepositoryTagCommit>
            >)
        : undefined
      : typeof sourceRefField === 'string'
        ? {
            hash: sourceRefField,
          }
        : undefined

  const warning = getOperationWarning(operationName, resourceTypePlural)

  const data =
    targets
      ?.filter(
        (
          target
        ): target is {
          label: string
          value: Extract<(typeof targets)[number]['value'], { id: number }>
        } => {
          return (
            target.value !== 'add-server' &&
            isDefined(target.value) &&
            isDefined(target.label)
          )
        }
      )
      .toSorted(({ label: firstName }, { label: secondName }) =>
        firstName.localeCompare(secondName)
      )
      .map(({ label: name, value }) => {
        if (!isMobile) {
          return {
            name: ResourceName({
              resourceType: 'servers',
              name,
              detailsPageUrl: joinPaths([
                environmentUrl,
                'servers',
                String(value.id) as ':resourceId',
              ]),
            }),
            provider: ResourceProvider(value),
          }
        }

        const { prefixNode, prefixBackgroundColor } =
          getResourceCardAvatar(name)

        return {
          title: name,
          headerLabel: label.server,
          prefixNode,
          prefixBackgroundColor,
          items: [
            {
              label: 'Provider',
              value: ResourceProvider(value),
            },
          ],
          viewDetailsHref: joinPaths([
            environmentUrl,
            'servers',
            String(value.id) as ':resourceId',
          ]),
        }
      }) ?? []

  return (
    <>
      <Text
        title={`${formTitlePrefix}: "${resourceName}"`}
        subTitle={getOperationSubtitle(operationName)}
      />
      {warning && (
        <Alert
          type={warning.type}
          alertDescription={warning.description}
        />
      )}
      <>
        {isDefined(sourceRefName) && (
          <ReviewBoxComponent>
            <ReviewBoxComponent type="default">
              <ReviewContentComponent
                content={`${sourceTypeName}: ${sourceRefName}`}
                icon={sourceTypeValue ?? ''}
                iconColor={getColor('slate.400')}
              />
              {isDefined(sourceRefCommit) && (
                <>
                  {'url' in sourceRefCommit &&
                    isDefined(sourceRefCommit.url) &&
                    isDefined(sourceRefCommit.hash) && (
                      <ReviewContentComponent
                        content={
                          <CommitDescription>
                            {`Commit: `}
                            <NavigationLink
                              isExternalUrl
                              target="_blank"
                              to={sourceRefCommit.url}
                              rel="noreferrer noopener"
                            >
                              {isDefined(sourceRefCommit.message)
                                ? `(${sourceRefCommit.hash.slice(0, 8)})`
                                : sourceRefCommit.hash}
                            </NavigationLink>
                            {sourceRefCommit.message}
                          </CommitDescription>
                        }
                        icon="commit"
                        iconBackgroundColor={getColor('transparent')}
                        iconColor={getColor('slate.400')}
                      />
                    )}
                  {'committed_at' in sourceRefCommit &&
                    isDefined(sourceRefCommit.committed_at) &&
                    isDefined(sourceRefCommit.author_name) && (
                      <ReviewContentComponent
                        content={
                          <CommitedAtDescription>
                            {`Commited at: ${formatDateTime(
                              sourceRefCommit.committed_at
                            )}, By: ${sourceRefCommit.author_name}`}
                          </CommitedAtDescription>
                        }
                        icon="user"
                        iconBackgroundColor={getColor('transparent')}
                        iconColor={getColor('slate.400')}
                      />
                    )}
                </>
              )}
            </ReviewBoxComponent>
            {isDefined(lastDeployedCommit) &&
              isDefined(sourceRefCommit) &&
              lastDeployedCommit.hash.startsWith(sourceRefCommit.hash) && (
                <BranchInformationAlert>
                  <ContentIcon
                    backgroundColor={getColor('transparent')}
                    color={getColor('orange.400')}
                  >
                    {iconLoader('warning', 13)}
                  </ContentIcon>
                  <CommitDescription>
                    This commit is already included in your last successful
                    deploy.
                  </CommitDescription>
                </BranchInformationAlert>
              )}
          </ReviewBoxComponent>
        )}
      </>
      {shouldShowTriggerCommentField && (
        <>
          <Controller
            control={control}
            name="trigger_comment"
            defaultValue=""
            render={({ ref, ...controllerProps }) => (
              <>
                <Label
                  value="Comment (Optional)"
                  helpValue="Optional comment to explain why this deploy is being triggered."
                />
                <TextArea
                  {...controllerProps}
                  inputref={ref}
                  error={formState.errors.trigger_comment}
                  maxLength={255}
                  placeholder="Example: Redeploying to apply updated environment variables."
                />
              </>
            )}
          />
        </>
      )}
      {targets &&
        (isMobile ? (
          <ResourceDataCardList
            isLoading={false}
            paddingLeft="0"
            paddingRight="0"
            cards={data as ResourceDataCardProps[]}
          />
        ) : (
          <TableWrapper>
            <Table
              columns={[
                {
                  accessor: 'name',
                  Header: label.server,
                },
                {
                  accessor: 'provider',
                  Header: 'Provider',
                },
              ]}
              data={data}
              hoverColor={getColor('indigo.10')}
              alignEndLastColumn={false}
            />
          </TableWrapper>
        ))}
    </>
  )
}

export { RunStep }
