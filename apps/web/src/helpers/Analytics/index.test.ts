import { Analytics, segmentAnalytics } from '.'

describe('Test Analytics', () => {
  describe('Analytics.trackActionEvent', () => {
    it.each([
      { pageName: 'Home', expected: 'Home' },
      { pageName: 'Home - Devopness', expected: 'Home' },
      { pageName: 'Home - Devopness - Devopness', expected: 'Home' },
      { pageName: 1, expected: '1' },
      { pageName: true, expected: 'true' },
      { pageName: null, expected: 'null' },
      { pageName: undefined, expected: 'undefined' },
    ])(
      "if has '- Devopness' in 'page_name' eventProperties should remove them ($pageName)",
      ({ pageName, expected }) => {
        const segmentAnalyticsSpy = jest.spyOn(segmentAnalytics, 'track')

        Analytics.trackActionEvent('Some button clicked', {
          page_name: pageName,
        })

        expect(segmentAnalyticsSpy).toHaveBeenCalledWith(
          'Some button clicked',
          {
            page_name: expected,
          }
        )
      }
    )

    it.each([
      { someRandom: 'random' },
      undefined,
    ])(
      'should call segmentAnalytics.track with given eventProperties',
      (eventProperties) => {
        const segmentAnalyticsSpy = jest.spyOn(segmentAnalytics, 'track')

        Analytics.trackActionEvent('Some button clicked', eventProperties)

        expect(segmentAnalyticsSpy).toHaveBeenCalledWith(
          'Some button clicked',
          eventProperties
        )
      }
    )
  })
})
