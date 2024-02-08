import React, { useEffect, useMemo, useState } from 'react'

import moment from 'moment'

import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import { usePipeline } from 'src/services/hooks/pipeline/pipeline'
import { formatDateTime } from 'src/utils/timeFormatters'

type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

interface PipelineDetailsProps {
  pipelineId: string
}

function PipelineDetails({ pipelineId }: PipelineDetailsProps) {
  const { pipeline, isLoading } = usePipeline(parseInt(pipelineId))
  const [
    pipelineDetails,
    setPipelineDetails,
  ] = useState<Details[]>([])

  const formattedDetailsToComponent = useMemo(
    () => [
      {
        label: 'Pipeline',
        items: [
          {
            label: 'Name',
            value: pipeline?.name,
          },
          {
            label: 'Resource',
            value: pipeline?.resource_type,
          },
          {
            label: 'Operation',
            value: pipeline?.operation_human_readable,
          },
          {
            label: 'Max parallel actions',
            value: pipeline?.max_parallel_actions || 'Unlimited',
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: pipeline?.updated_at
              ? moment(new Date(pipeline?.updated_at)).format(
                  'MMMM DD, YYYY, HH:mm:ss'
                )
              : EMPTY_CONTENT,
          },
          {
            label: 'Created at',
            value: pipeline?.created_at
              ? moment(new Date(pipeline?.created_at)).format(
                  'MMMM DD, YYYY, HH:mm:ss'
                )
              : EMPTY_CONTENT,
          },
          {
            label: 'Created by',
            value: pipeline?.created_by_user.name,
          },
        ],
      },
    ],
    [
      pipeline,
    ]
  )

  useEffect(() => {
    setPipelineDetails(formattedDetailsToComponent)
  }, [
    formattedDetailsToComponent,
    pipeline,
  ])

  if (isLoading) return <Loading />

  return <ViewDetails data={pipelineDetails} />
}

export default PipelineDetails
