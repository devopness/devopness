import { AnalyticsBrowser } from '@segment/analytics-next'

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

export class Analytics {
  public static resetUserIdentity() {
    segmentAnalytics.reset()
  }

  public static trackActionEvent(eventName: string) {
    segmentAnalytics.track(eventName)
  }

  public static trackGroupCall(groupId: string) {
    segmentAnalytics.group(groupId)
  }

  public static trackPageView(pageName: string) {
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
