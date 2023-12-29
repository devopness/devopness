import { SdkModels } from '@devopness/sdk-js'

// TODO: populate this mock with more data
const cronJobOptionsStaticMock: SdkModels.CronJobOptions = {
  frequencies: [
    {
      value: '0 0 1 * *',
      human_readable: SdkModels.CronJobPattern.EveryMinute,
      hint: 'Some hint',
    },
  ],
}

export { cronJobOptionsStaticMock }
