import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  addSSL: (
    applicationId: number,
    sslCertificateCreate: SdkModels.SslCertificateCreate,
    ...others: Function[]
  ) => handleApiResponse(
    () => devopnessApi.applications.addSslCertificateToApplication(applicationId, sslCertificateCreate),
    ...others
  ),
  fetchSSLCertificate: (sslCertificateId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.sslCertificates.getSslCertificate(sslCertificateId),
    ...others
  ),
  deleteSSL: (sslCertificateId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.sslCertificates.deleteSslCertificate(sslCertificateId),
    ...others
  )
}
