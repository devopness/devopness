import React from 'react'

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
  const { pipeline: pipelineField, branch: branchField } =
    useFormValues<RunStepFormData>()
  const { data: environment, isLoading: isLoadingEnvironment } = useEnvironment(
    int(environmentId)
  )

  const isLoading = !pipelineField || isLoadingEnvironment || !environment

  if (isLoading) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  const pipeline = pipelineField.value
  const branch = isDefined(branchField) ? branchField.value : undefined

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
          iconBackgroundColor={getColor('environment')}
          iconColor={getColor('white')}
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
          iconBackgroundColor={getColor('applications')}
          iconColor={getColor('white')}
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
          iconBackgroundColor={getColor('applications')}
          iconColor={getColor('white')}
          fontWeightBold
        />
        {branch && (
          <>
            <ReviewBoxComponent type="default">
              <ReviewContentComponent
                content={
                  <ContentValue>
                    {`Branch: `}
                    {branch.name}
                  </ContentValue>
                }
                icon="branch"
                iconColor={getColor('gray')}
                fontWeightBold
              />
              <ReviewContentComponent
                content={
                  <CommitDescription>
                    {`Commit: `}
                    <Link
                      isExternalUrl
                      target="_blank"
                      to={branch.commit.url}
                      rel="noreferrer noopener"
                    >
                      ({branch.commit.hash.slice(0, 8)})
                    </Link>
                    {branch.commit.message}
                  </CommitDescription>
                }
                icon="commit"
                iconBackgroundColor={getColor('transparent')}
                iconColor={getColor('gray')}
              />
              <ReviewContentComponent
                content={
                  <CommitedAtDescription>
                    {`Commited at: ${formatDateTime(
                      branch.commit.committed_at
                    )}, By: ${branch.commit.author_name}`}
                  </CommitedAtDescription>
                }
                icon="user"
                iconBackgroundColor={getColor('transparent')}
                iconColor={getColor('gray')}
              />
            </ReviewBoxComponent>
            {isDefined(lastCommit) && lastCommit.hash == branch.commit.hash && (
              <BranchInformationAlert>
                <ContentIcon
                  backgroundColor={getColor('transparent')}
                  color={getColor('progress50')}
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
