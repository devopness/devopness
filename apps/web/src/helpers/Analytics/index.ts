import { AnalyticsBrowser } from '@segment/analytics-next'
import has from 'lodash/has'

/**
Documentation and examples for each tracking method can be found at:
https://segment.com/docs/connections/sources/catalog/libraries/website/javascript

IMPORTANT:
`ANALYTICS_SEGMENT_WRITE_KEY` should only be set in production environment
(app.devopness.com) as we don't want to track events in dev/dogfood/staging.
In the future we might want to set up a separate writeKey for testing purposes
*/

const segmentWriteKey = process.env.ANALYTICS_SEGMENT_WRITE_KEY ?? ''
const segmentAnalytics = AnalyticsBrowser.load({ writeKey: segmentWriteKey })

class Analytics {
  public static resetUserIdentity() {
    segmentAnalytics.reset()
  }

  public static trackActionEvent(
    eventName: string,
    eventProperties?: Record<string, any>
  ) {
    if (has(eventProperties, 'page_name'))
      segmentAnalytics.track(eventName, {
        ...eventProperties,
        page_name: String(eventProperties?.page_name)
          .replace(/ - Devopness/g, '')
          .trim(),
      })
    else segmentAnalytics.track(eventName, eventProperties)
  }

  public static trackGroupCall(groupId: string) {
    segmentAnalytics.group(groupId)
  }

  public static trackPageView(pageName?: string) {
    if (!pageName) {
      const titleSuffix = ' - Devopness'
      pageName = document.title.split(titleSuffix)[0]
    }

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

  public static trackUserIdentity(
    userId: number,
    userName: string,
    userEmail: string
  ) {
    segmentAnalytics.identify(userId.toString(), {
      name: userName,
      email: userEmail,
    })
  }
}

export { Analytics, segmentAnalytics }
