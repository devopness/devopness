import React, { useEffect, useMemo, useState } from 'react'

import moment from 'moment'

import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import { usePipeline } from 'src/services/hooks/pipeline/pipeline'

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
        category: 'Pipeline',
        items: [
          {
            label: 'Name',
            value: pipeline?.name,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Resource',
            value: pipeline?.resource_type,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Operation',
            value: pipeline?.operation_human_readable,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Max parallel actions',
            value: pipeline?.max_parallel_actions || 'Unlimited',
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: pipeline?.updated_at
              ? moment(new Date(pipeline?.updated_at)).format(
                  'MMMM DD, YYYY, HH:mm:ss'
                )
              : EMPTY_CONTENT,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Created at',
            value: pipeline?.created_at
              ? moment(new Date(pipeline?.created_at)).format(
                  'MMMM DD, YYYY, HH:mm:ss'
                )
              : EMPTY_CONTENT,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Created by',
            value: pipeline?.created_by_user.name,
            type: DetailsItemTypes.Text,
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
