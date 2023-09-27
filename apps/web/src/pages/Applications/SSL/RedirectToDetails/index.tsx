import React, { memo } from 'react'

import { Redirect } from '@reach/router'

import Loading from 'src/components/ViewDetails/Loading'
import useLocation from 'src/hooks/useLocation'
import { useSslCertificate } from 'src/services/hooks/sslCertificate/sslCertificate'
import int from 'src/utils/int'

type SslCertificateRedirectToDetailsProps = {
  sslCertificateId: string
}

const SslCertificateRedirectToDetails = ({
  sslCertificateId,
}: SslCertificateRedirectToDetailsProps): JSX.Element => {
  const { sslCertificate, isLoading, isError } = useSslCertificate(
    int(sslCertificateId)
  )
  const { location } = useLocation()

  if (isLoading) return <Loading />

  if (isError || !sslCertificate || !sslCertificate.application)
    return (
      <Redirect
        noThrow
        to="/404"
      />
    )

  const redirectTo = `${location.pathname}/../../applications/${sslCertificate.application.id}/ssl-certificates/${sslCertificate.id}`

  return (
    <Redirect
      noThrow
      to={redirectTo}
    />
  )
}

export default memo(SslCertificateRedirectToDetails)
