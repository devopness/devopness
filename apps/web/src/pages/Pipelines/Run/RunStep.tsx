import React from 'react'
import type { UnpackNestedValue } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { PrepareStepFormData } from './PrepareStep'
import {
  BranchInformationAlert,
  CommitDescription,
  CommitedAtDescription,
  ContentIcon,
  ContentValue,
} from './styled'
import { Text } from 'src/components/Forms'
import Container from 'src/components/Forms/Container'
import LoadingForm from 'src/components/Forms/Loading'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import Link from 'src/components/Link'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

type RunStepFormData = PrepareStepFormData

type RunStepProps = {
  basePath: string
  environmentId: string
  lastCommit?: SdkModels.ActionDeploymentCommit
}

function RunStep({ basePath, environmentId, lastCommit }: RunStepProps) {
  const {
    pipeline: pipelineField,
    source_type: sourceTypeField,
    source_ref: sourceRefField,
  } = useFormValues<Partial<UnpackNestedValue<RunStepFormData>>>()
  const { data: environment, isLoading: isLoadingEnvironment } = useEnvironment(
    int(environmentId)
  )

  const isLoading =
    !isDefined(pipelineField) || isLoadingEnvironment || !environment

  if (isLoading) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  const pipeline = pipelineField.value
  const sourceTypeName = sourceTypeField?.label
  const sourceTypeValue = sourceTypeField?.value
  const sourceRefName =
    typeof sourceRefField === 'object'
      ? sourceRefField?.value.name
      : sourceRefField
  const sourceRefCommit =
    isDefined(sourceRefField) && typeof sourceRefField === 'object'
      ? 'commit' in sourceRefField.value
        ? sourceRefField.value.commit
        : undefined
      : undefined

  return (
    <>
      <Text
        title="Ready to run pipeline?"
        subTitle="Verify the information provided below to ensure the accurate execution of the pipeline operation."
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`Environment: ${environment.name}`}
          icon="cubes"
          iconBackgroundColor={getColor('tailwind.orange.650')}
          iconColor={getColor('tailwind.white')}
          fontWeightBold
        />
        <ReviewContentComponent
          content={
            <ContentValue>
              {`Pipeline: `}
              <Link
                isExternalUrl={false}
                to={path.join(basePath, 'pipelines', String(pipeline.id))}
              >
                {pipeline.name}
              </Link>
            </ContentValue>
          }
          icon="devices"
          iconBackgroundColor={getColor('tailwind.purple.DEFAULT')}
          iconColor={getColor('tailwind.white')}
          fontWeightBold
        />
        <ReviewContentComponent
          content={
            <ContentValue>
              {`Operation: `}
              {pipeline.operation}
            </ContentValue>
          }
          icon="devices"
          iconBackgroundColor={getColor('tailwind.purple.DEFAULT')}
          iconColor={getColor('tailwind.white')}
          fontWeightBold
        />
        {isDefined(sourceRefName) && (
          <>
            <ReviewBoxComponent type="default">
              <ReviewContentComponent
                content={`${sourceTypeName}: ${sourceRefName}`}
                icon={sourceTypeValue ?? ''}
                iconColor={getColor('tailwind.gray.DEFAULT')}
                fontWeightBold
              />
              {isDefined(sourceRefCommit) && (
                <>
                  {isDefined(sourceRefCommit.url) &&
                    isDefined(sourceRefCommit.hash) &&
                    isDefined(sourceRefCommit.message) && (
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
                              ({sourceRefCommit.hash?.slice(0, 8)})
                            </Link>
                            {sourceRefCommit.message}
                          </CommitDescription>
                        }
                        icon="commit"
                        iconBackgroundColor={getColor('tailwind.transparent')}
                        iconColor={getColor('tailwind.gray.DEFAULT')}
                      />
                    )}
                  {isDefined(sourceRefCommit.committed_at) &&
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
                        iconBackgroundColor={getColor('tailwind.transparent')}
                        iconColor={getColor('tailwind.gray.DEFAULT')}
                      />
                    )}
                </>
              )}
            </ReviewBoxComponent>
            {isDefined(lastCommit) &&
              isDefined(sourceRefCommit) &&
              lastCommit.hash == sourceRefCommit.hash && (
                <BranchInformationAlert>
                  <ContentIcon
                    backgroundColor={getColor('tailwind.transparent')}
                    color={getColor('tailwind.orange.400')}
                  >
                    {iconLoader('warning', 13)}
                  </ContentIcon>
                  <CommitDescription>
                    This commit is already included in your last successful
                    deploy.
                  </CommitDescription>
                </BranchInformationAlert>
              )}
          </>
        )}
      </ReviewBoxComponent>
    </>
  )
}

export type { RunStepFormData }
export { RunStep }
