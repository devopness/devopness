import { useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useNotifications } from 'src/hooks/notification'

import { isDefined } from './type-guards'

type RedirectProps = {
  to: string
  replace?: boolean
  search?: Record<string, unknown>
  alert?: {
    message: string
    type: 'success' | 'error'
  }
}

/**
 * JSX Component to navigate user, useful when validating permissions
 * helps avoiding useEffects/useStates to handle validation
 *
 * This component is not to be used in Router to declare route redirects
 * @see {@link https://reactrouter.com/en/main/upgrading/reach#redirect-redirectto-isredirect}
 *
 * This component exists in Reach Router but it is not available in React Router v6
 * @see {@link https://reactrouter.com/en/main/upgrading/reach#what-about-clicking-links-that-arent-updated}
 */
function Redirect({ alert, to, replace, search }: RedirectProps) {
  const navigate = useNavigate()
  const { notifyError, notifySuccess } = useNotifications()
  const notificationsByType = {
    success: notifySuccess,
    error: notifyError,
  } as const satisfies Record<
    NonNullable<typeof alert>['type'],
    (message: string) => void
  >

  useEffect(() => {
    navigate({ to, replace, search })

    return () => {
      if (!isDefined(alert)) return

      notificationsByType[alert.type](alert.message)
    }
  }, [])

  return null
}

export { Redirect }
