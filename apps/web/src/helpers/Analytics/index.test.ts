import { Analytics, segmentAnalytics } from '.'

describe('Test Analytics', () => {
  describe('Analytics.trackActionEvent', () => {
    it.each([
      {
        pageName: 'Home',
        expected: 'Home',
      },
      {
        pageName: 'Home - Devopness',
        expected: 'Home',
      },
      {
        pageName: 'Home - Devopness - Devopness',
        expected: 'Home',
      },
    ])(
      "if has '- Devopness' in 'page_name' eventProperties should remove them ($pageName)",
      ({ pageName, expected }) => {
        const segmentAnalyticsSpy = jest.spyOn(segmentAnalytics, 'track')

        Analytics.trackActionEvent('Help Button Clicked', {
          page_title: pageName,
        })

        expect(segmentAnalyticsSpy).toHaveBeenCalledWith(
          'Help Button Clicked',
          {
            page_title: pageName,
            page_name: expected,
          }
        )
      }
    )

    it.each([
      {
        environment_type: 'development',
      },
      {
        environment_type: 'staging',
      },
    ] as const)(
      'should call segmentAnalytics.track with given eventProperties',
      (eventProperties) => {
        const segmentAnalyticsSpy = jest.spyOn(segmentAnalytics, 'track')

        Analytics.trackActionEvent('Environment Kickoff', eventProperties)

        expect(segmentAnalyticsSpy).toHaveBeenCalledWith(
          'Environment Kickoff',
          eventProperties
        )
      }
    )
  })
})
