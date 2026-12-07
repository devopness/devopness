import { SdkModels } from '@devopness/sdk-js'

type SslCertificateResponseMock = Pick<
  SdkModels.SslCertificate,
  | 'id'
  | 'name'
  | 'issuer'
  | 'validation_level'
  | 'active'
  | 'expires_at'
  | 'last_renewed_at'
  | 'updated_at'
  | 'created_at'
  | 'created_by_user'
>

export const sslCertificateResponseMock: SslCertificateResponseMock = {
  id: 1,
  name: 'devopness.com',
  issuer: SdkModels.SslCertificateIssuer.LetsEncrypt,
  validation_level: SdkModels.SslCertificateValidationLevel.DV,
  active: true,
  expires_at: '2021-09-01T00:00:00.000Z',
  last_renewed_at: '2021-09-01T00:00:00.000Z',
  updated_at: '2021-09-01T00:00:00.000Z',
  created_at: '2021-09-01T00:00:00.000Z',
  created_by_user: {
    id: 1,
    name: 'John Doe',
    email: 'johndoe@email.com',
    url_slug: 'john-doe',
  },
}
