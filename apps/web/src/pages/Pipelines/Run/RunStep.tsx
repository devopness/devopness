import React from 'react'
import { useFormContext, useWatch } from 'react-hook-form'

import path from 'path'

import type { PrepareStepFormData } from './PrepareStep'
import { ContentValue } from './styled'
import { Text } from 'src/components/Forms'
import Container from 'src/components/Forms/Container'
import LoadingForm from 'src/components/Forms/Loading'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import Link from 'src/components/Link'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'

export type RunStepFormData = PrepareStepFormData

export default function RunStep<FormData extends RunStepFormData>({
  basePath,
  environmentId,
}: {
  basePath: string
  environmentId: string
}) {
  const { control } = useFormContext<FormData>()
  const pipeline = useWatch<FormData['pipeline']>({
    control,
    name: 'pipeline',
  })
  const { data: environment, isLoading: isLoadingEnvironment } = useEnvironment(
    int(environmentId)
  )

  const isLoading = !pipeline || isLoadingEnvironment || !environment

  if (isLoading) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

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
          iconBackgroundColor="environment"
          iconColor="white"
          fontWeightBold
        />
        <ReviewContentComponent
          content={
            <ContentValue>
              {`Pipeline: `}
              <Link
                isExternalUrl={false}
                to={path.join(basePath, 'pipelines', String(pipeline.value.id))}
              >
                {pipeline.value.name}
              </Link>
            </ContentValue>
          }
          icon="devices"
          iconBackgroundColor="applications"
          iconColor="white"
          fontWeightBold
        />
        <ReviewContentComponent
          content={
            <ContentValue>
              {`Operation: `}
              {pipeline.value.operation}
            </ContentValue>
          }
          icon="devices"
          iconBackgroundColor="applications"
          iconColor="white"
          fontWeightBold
        />
      </ReviewBoxComponent>
    </>
  )
}
