import { useEffect } from 'react'

import { isDefined } from './type-guards'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'

type RedirectProps = {
  to: string
  alert?: {
    message: string
    type: 'success' | 'error'
  }
} & Parameters<ReturnType<typeof useLocation>['navigate']>[1]

/**
 * JSX Component to navigate user, useful when validating permissions
 * helps avoiding useEffects/useStates to handle validation
 *
 * This component is not to be used in Router to declare route redirects
 * @see {@link https://reactrouter.com/en/main/upgrading/reach#redirect-redirectto-isredirect}
 *
 * This component exists in Reach Router but it is not available in React Router v6
 * @see {@link https://reactrouter.com/en/main/upgrading/reach#what-about-clicking-links-that-arent-updated}
 *
 * TODO: update component to handle location arg
 * @see {src/app/components/Router/index.js:169:9}
 */
function Redirect({ alert, to, replace, state }: RedirectProps) {
  const { navigate } = useLocation()
  const { notifyError, notifySuccess } = useNotifications()
  const notificationsByType = {
    success: notifySuccess,
    error: notifyError,
  } as const satisfies Record<
    NonNullable<typeof alert>['type'],
    (message: string) => void
  >

  useEffect(() => {
    navigate(to, {
      replace,
      state,
    })

    return () => {
      if (!isDefined(alert)) return

      notificationsByType[alert.type](alert.message)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return null
}

export { Redirect }
