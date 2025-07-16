import React, { useEffect, useMemo } from 'react'

import { PageLoader } from '@devopness/ui-react'

import { getAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useCredential } from 'src/services/hooks/credentials'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

const GIF_SPACESHIP = getAssetURLFor('images/devopness_spaceship.gif')

function NewSourceProvider() {
  const { notifyError, triggerNotification } = useNotifications()
  const { navigate } = useLocation()
  const query: URLSearchParams = new URLSearchParams(location.search)
  const projectId = query.get('project_id') || ''
  const environmentId = query.get('environment_id') || ''

  const { create: addEnvironmentCredential, isMutating: isCreating } =
    useCredential(null)

  const pathToSourceProviders = useMemo(
    () =>
      joinPaths([
        '/',
        'projects',
        String(projectId) as ':projectId',
        'environments',
        String(environmentId) as ':environmentId',
        'credentials',
      ]),
    [
      projectId,
      environmentId,
    ]
  )

  useEffect(() => {
    if (query.has('error')) {
      notifyError(query.get('error') ?? '')
      navigate(pathToSourceProviders)
      return
    }

    if (isCreating) return

    const provider = query.get('provider') || ''
    const code = query.get('code') || ''

    addEnvironmentCredential(
      {
        environmentId: int(environmentId),
        // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
        provider_code: provider,
        name: provider,
        // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
        provider_type: 'source_provider',
        active: true,
        settings: {
          credential: {
            callback_code: code,
          },
        },
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'credential',
          operation: 'add',
        })
        navigate(
          joinPaths([
            '/',
            'projects',
            String(projectId) as ':projectId',
            'environments',
            String(environmentId) as ':environmentId',
            'credentials',
            String(data.id) as ':credentialId',
          ])
        )
      },
      (error) => {
        const formattedErrorsMessage = isDefined(error.errors)
          ? Object.entries(error.errors)
              .map(
                ([
                  key,
                  errors,
                ]) => `${key}: ${errors.join(', ')}`
              )
              .join('')
          : ''
        const fullErrorMessage = `${error.message}: ${formattedErrorsMessage}`
        notifyError(fullErrorMessage)
        navigate(pathToSourceProviders)
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <PageLoader imageSrc={GIF_SPACESHIP} />
}

export { NewSourceProvider }
