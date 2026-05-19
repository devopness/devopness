import React from 'react'
import { Alert } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'

type NoLinkedCredentialInfoBannerProps = {
  providerCode?: string
  providerName?: string
  organizationSlug?: string
  projectId: number
  environmentId: number
  resourceType: 'application' | 'server' | 'network'
  shouldShow: boolean
}

function NoLinkedCredentialInfoBanner({
  providerCode,
  providerName,
  organizationSlug,
  projectId,
  environmentId,
  resourceType,
  shouldShow,
}: NoLinkedCredentialInfoBannerProps) {
  const { pathname } = useLocation()

  if (!shouldShow || !providerCode || !providerName || !organizationSlug) {
    return null
  }

  const linkToAddCredential = `/@${organizationSlug}/credentials/add?provider=${providerCode}&returnTo=${encodeURIComponent(pathname)}`
  const linkToLinkCredential = `/projects/${projectId}/environments/${environmentId}/credentials/link`

  const resourceAction = `create ${resourceType === 'application' ? 'an' : 'a'} ${resourceType}`

  return (
    <div
      style={{
        paddingTop: '0.5rem',
      }}
    >
      <Alert
        type="warning"
        noPadding
        canClose={false}
        alertDescription={
          <span
            style={{
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            Could not find a {providerName} credential linked to this
            environment. Please{' '}
            <NavigationLink to={linkToAddCredential}>
              create a new credential
            </NavigationLink>{' '}
            or{' '}
            <NavigationLink to={linkToLinkCredential}>
              link an existing one
            </NavigationLink>{' '}
            to {resourceAction}.
          </span>
        }
      />
    </div>
  )
}

export default NoLinkedCredentialInfoBanner
