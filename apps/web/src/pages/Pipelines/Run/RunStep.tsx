import React from 'react'
import type { UnpackNestedValue } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { RunPipelineFormData } from '.'
import {
  BranchInformationAlert,
  CommitDescription,
  CommitedAtDescription,
  ContentIcon,
} from './styled'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import Link from 'src/components/Link'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'
import { getOperationSubtitle, getOperationWarning } from './utils'
import { Alert } from '@devopness/ui-react'

type RunStepProps = {
  formTitlePrefix: string
  lastDeployedCommit?: Pick<SdkModels.ActionDeploymentCommit, 'hash'>
  operationName: string
  resourceName: string
  resourceTypePlural: string | undefined
}

function RunStep({
  formTitlePrefix,
  lastDeployedCommit,
  resourceName,
  operationName,
  resourceTypePlural,
}: RunStepProps) {
  const { source_type: sourceTypeField, source_ref: sourceRefField } =
    useFormValues<Partial<UnpackNestedValue<RunPipelineFormData>>>()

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
        ? { hash: sourceRefField }
        : undefined

  const warning = getOperationWarning(operationName, resourceTypePlural)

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
                            <Link
                              isExternalUrl
                              target="_blank"
                              to={sourceRefCommit.url}
                              rel="noreferrer noopener"
                            >
                              {isDefined(sourceRefCommit.message)
                                ? `(${sourceRefCommit.hash.slice(0, 8)})`
                                : sourceRefCommit.hash}
                            </Link>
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
    </>
  )
}

export { RunStep }
