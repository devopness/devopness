import type { SdkModels } from '@devopness/sdk-js'

import type { OptionProps } from 'src/components/Forms'

export enum ProvidersAcronym {
  SELF_HOSTED = 'self-hosted',
  AWS = 'aws',
  DIGITAL_OCEAN = 'digitalocean',
  GCP = 'gcp',
}

export interface StepDetails {
  label: string
  validateFields: string[]
}

export interface SpecificationsStepProps {
  provider: ProvidersAcronym
}

export interface OriginStepProps {
  onChangeProvider: (credentialId: ProvidersAcronym) => void
  cloudProviderOptions: OptionProps[]
  loadingProviders: boolean
}

// TODO: Refactor code to centralize the keys and names used in Input, see: https://devopness.atlassian.net/browse/DVN-13501
export interface CreateServerProps {
  credential_id: SelectOption<number>
  provision_settings: SelectOption<string>
  environment: SelectOption<number>
  hostname: string
  ip_address: string
  ssh_port: number
  validate_web_public_access: SelectOption<boolean>
  cloud_service: SelectOption<SdkModels.ServerCloudServiceCode>
  instance: SelectOption<string>
  region: SelectOption<string>
  self_hosted: boolean
  storage_size: number
  os_version_code: SelectOption<SdkModels.CloudOsVersionCode>
  maxParallelActions: string
  subnet: SelectOption<SdkModels.SubnetRelation>
}

export interface SelectOption<T> {
  label: string
  value: T
}
