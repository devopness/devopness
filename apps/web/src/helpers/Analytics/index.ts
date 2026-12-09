import type { SdkModels } from '@devopness/sdk-js'
import { AnalyticsBrowser } from '@segment/analytics-next'
import type {
  DevopnessResourceType,
  ResourceType,
} from 'src/constants/resourceTypes'
import type { Operation } from 'src/hooks/useUserPermissions'

/**
Documentation and examples for each tracking method can be found at:
https://segment.com/docs/connections/sources/catalog/libraries/website/javascript

IMPORTANT:
`NEXT_PUBLIC_ANALYTICS_SEGMENT_WRITE_KEY` should only be set in production environment
(app.devopness.com) as we don't want to track events in dev/dogfood/staging.
In the future we might want to set up a separate writeKey for testing purposes
*/

const segmentWriteKey = import.meta.env.VITE_ANALYTICS_SEGMENT_WRITE_KEY ?? ''

// Only initialize segmentAnalytics if the writeKey is defined, to prevent 404 and invalid writeKey errors
// when initializing the web app in dev mode
const segmentAnalyticsInstance =
  segmentWriteKey && segmentWriteKey != ''
    ? AnalyticsBrowser.load({
        writeKey: segmentWriteKey,
      })
    : null

// Create a `segmentAnalytics` wrapper, so it is never null, preventing errors
// on `Analytics/index.test.ts` as Jest type checker fails when it notices it
// could be null when a key is not defined in the `.env` file
const segmentAnalytics = {
  track: (...args: Parameters<typeof AnalyticsBrowser.prototype.track>) => {
    segmentAnalyticsInstance?.track(...args)
  },
  page: (...args: Parameters<typeof AnalyticsBrowser.prototype.page>) => {
    segmentAnalyticsInstance?.page(...args)
  },
  identify: (
    ...args: Parameters<typeof AnalyticsBrowser.prototype.identify>
  ) => {
    segmentAnalyticsInstance?.identify(...args)
  },
  group: (...args: Parameters<typeof AnalyticsBrowser.prototype.group>) => {
    segmentAnalyticsInstance?.group(...args)
  },
  reset: () => {
    segmentAnalyticsInstance?.reset()
  },
}

function handlePageTitle(pageTitle: string) {
  const TITLE_SUFFIX = ' - Devopness'
  return pageTitle.replace(new RegExp(TITLE_SUFFIX, 'g'), '').trim()
}

type ActionEventParams = {
  'Help Button Clicked': {
    page_title: string
  }
  'Form Error': {
    page_title: string
    step_name: string
    error_message: string
  }
  'Form Event': {
    event_name: 'Show Step' | 'Cancel Form' | 'Previous Step' | 'Next Step'
    step_name: string
  }
  'Form Submitted': {
    page_title: string
  }
  'Resource Operation': {
    operation: Extract<Operation, 'create' | 'read' | 'update' | 'delete'>
    name: ResourceType | DevopnessResourceType
    provider_name: 'Devopness' | Omit<string, 'Devopness'> | undefined
    id: string | number | undefined
  }
  /** Dispatched on user login */
  'User Logged In': { email: string }
  /** Dispatched after sign up form submitted
   * User still needs to active/verify email
   *
   * 1/3 Step in SignUp
   */
  'Inactive User Created': { email: string }
  /** Dispatched on AccountVerify form submit */
  'Account Verify Attempt Submitted': {
    email: string
  }
  /**
   * Dispatched on AccountVerify after success on verify AND user is logged in
   *
   * 2/3 Step in SignUp
   */
  'User Activated': {
    source:
      | 'from_invitation' // user created an account after being invited to a team
      | 'from_webapp'
    email: string
  }
  /** Dispatched on user sign up
   *
   * 3/3 Final Step in SignUp
   */
  'User Created': { email: string }
  // TODO: review the events below on [DVN-1789](https://devopness.atlassian.net/browse/DVN-1789)
  /** Dispatched when user access an environment without any servers
   *
   * WARNING: If a user never creates a server, then every time
   * they access the environment this event is dispatched
   */
  'Environment Kickoff': {
    environment_type: `${SdkModels.EnvironmentType}` | undefined
  }
  /** Dispatched from NoActiveServers page when a user clicks a button to redirect to server creation */
  'Server Add Button Clicked': {}
  /** Self Hosted Server related events */
  'Server Connect Successful': {
    id: string | number | undefined
  }
  'Sidebar Toggled': {
    collapsed: boolean
    trigger: 'button' | 'keyboard'
    width?: number
  }
  'Sidebar Resized': {
    width: number
  }
  'Organization Switched': {
    from_slug: string
    to_slug: string
    source: 'sidebar'
  }
  'Sidebar Nav Clicked': {
    item: 'home' | 'projects' | 'credentials' | 'teams' | 'roles' | 'settings'
    organization_slug: string
  }
}

class Analytics {
  public static resetUserIdentity() {
    segmentAnalytics.reset()
  }

  public static trackActionEvent<Event extends keyof ActionEventParams>(
    eventName: Event,
    eventProperties: ActionEventParams[Event]
  ) {
    segmentAnalytics.track(
      eventName,
      'page_title' in eventProperties
        ? {
            ...eventProperties,
            page_name: handlePageTitle(eventProperties.page_title),
          }
        : eventProperties
    )
  }

  public static trackGroupCall(groupId: string) {
    segmentAnalytics.group(groupId)
  }

  public static trackPageView(pageTitle?: string) {
    const pageName = handlePageTitle(pageTitle ?? document.title)

    if (pageName === '/' || window.location.pathname === '/') {
      // As we don't have a root/home page, the `/` location is only used to
      // redirect users either to `/signin` or to `/projects`, thus we don't
      // want to track the intermediate redirects that happen through `/`
      return
    }

    if (pageName.startsWith('/') && pageName === window.location.pathname) {
      // we don't want to track pages that do not have a title defined, hence
      // pages like `/projects/1` are discarded
      return
    }

    if (pageName === 'Devopness - Painless DevOps to everyone') {
      // If title was not updated up to this point, and page title remains with
      // default value, this is very likely a duplicated track request, so we
      // discard it.
      // TODO: make remove hardcoded default title making it dynamic
      // instead of 'Devopness - Painless DevOps to everyone' here
      return
    }

    segmentAnalytics.page(pageName)
  }

  public static trackUserIdentity({
    id,
    name,
    email,
  }: Pick<SdkModels.UserMe, 'id' | 'name' | 'email'>) {
    segmentAnalytics.identify(id.toString(), {
      name,
      email,
    })
  }
}

export { Analytics, segmentAnalytics }
