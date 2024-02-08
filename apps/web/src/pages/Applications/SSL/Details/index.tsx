import React, { memo, useEffect } from 'react'

import type { SslCertificate } from '@devopness/sdk-js/dist/api/generated/models'
import type { NavigateFn } from '@reach/router'

import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useEnvironment from 'src/services/hooks/environment'
import { useSslCertificate } from 'src/services/hooks/sslCertificate/sslCertificate'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'

type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

type SslCertificateDetailsProps = {
  sslCertificateId: string
  environmentId: string
  navigate: NavigateFn | Function
}

function SSLCertificateDetails({
  sslCertificateId,
  environmentId,
  navigate,
}: SslCertificateDetailsProps): JSX.Element {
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
): Details[] => [
  {
    label: 'SSL Certificate',
    items: [
      {
        label: 'Domain',
        value: sslCertificate?.name,
      },
      {
        label: 'Issuer',
        value: sslCertificate?.issuer,
      },
      {
        label: 'Validation Level',
        value: sslCertificate?.validation_level,
      },
      {
        label: 'Status',
        value: sslCertificate?.active ? 'Active' : 'Inactive',
      },
      {
        label: 'Expires at',
        value: formatDateTime(sslCertificate?.expires_at),
      },
      {
        label: 'Last Renewed at',
        value: formatDateTime(sslCertificate?.last_renewed_at),
      },
    ],
  },
  {
    label: 'Details',
    items: [
      {
        label: 'Last Updated',
        value: formatDateTime(sslCertificate?.updated_at),
      },
      {
        label: 'Created at',
        value: formatDateTime(sslCertificate?.created_at),
      },
      {
        label: 'Created by',
        value: sslCertificate?.created_by_user?.name,
      },
    ],
  },
]

export default memo(SSLCertificateDetails)
