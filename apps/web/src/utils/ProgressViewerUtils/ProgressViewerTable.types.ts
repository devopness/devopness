import { SdkModels } from '@devopness/sdk-js'

export interface ResourceProps extends SdkModels.Resource {
  data?: {
    name?: string
  }
}
