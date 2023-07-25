import React, { memo, useEffect } from 'react'

import type { SslCertificate } from '@devopness/sdk-js/dist/api/generated/models'
import type { NavigateFn } from '@reach/router'

import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useEnvironment from 'src/services/hooks/environment'
import { useSslCertificate } from 'src/services/hooks/sslCertificate/sslCertificate'
import int from 'src/utils/int'

type SslCertificateDetailsProps = {
  sslCertificateId: string
  environmentId: string
  navigate: NavigateFn | Function
}

const SSLCertificateDetails = ({
  sslCertificateId,
  environmentId,
  navigate,
}: SslCertificateDetailsProps): JSX.Element => {
  const { sslCertificate, isLoading: certificateLoading } = useSslCertificate(
    int(sslCertificateId)
  )
  const { data: environment, isLoading: environmentLoading } = useEnvironment(
    int(environmentId)
  )

  const loading = certificateLoading || environmentLoading
  const hasReadAccess =
    environment?.current_user_permissions?.includes('application:read')

  const detailsToComponent: Details[] =
    detailsToComponentFactory(sslCertificate)

  useEffect(() => {
    if ((!sslCertificate || !hasReadAccess) && !loading) {
      navigate(`../..`)
    }
  }, [
    hasReadAccess,
    loading,
    navigate,
    sslCertificate,
  ])

  if (loading) return <Loading />

  return <ViewDetails data={detailsToComponent} />
}

const detailsToComponentFactory = (
  sslCertificate: SslCertificate | undefined
): Details[] => {
  return [
    {
      category: 'SSL Certificate',
      items: [
        {
          label: 'Domain',
          value: sslCertificate?.name,
          type: DetailsItemTypes.Url,
          isExternalLink: true,
        },
        {
          label: 'Issuer',
          value: sslCertificate?.issuer,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Validation Level',
          value: sslCertificate?.validation_level,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Status',
          value: sslCertificate?.active ? 'Active' : 'Inactive',
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Expires at',
          value: sslCertificate?.expires_at,
          type: DetailsItemTypes.Date,
        },
        {
          label: 'Last Renewed at',
          value: sslCertificate?.last_renewed_at,
          type: DetailsItemTypes.Date,
        },
      ],
    },
    {
      category: 'Details',
      items: [
        {
          label: 'Last Updated',
          value: sslCertificate?.updated_at,
          type: DetailsItemTypes.Date,
        },
        {
          label: 'Created at',
          value: sslCertificate?.created_at,
          type: DetailsItemTypes.Date,
        },
        {
          label: 'Created by',
          value: sslCertificate?.created_by_user?.name,
          type: DetailsItemTypes.Text,
        },
      ],
    },
  ]
}

export default memo(SSLCertificateDetails)
