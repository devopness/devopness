import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  addSSL: (applicationId: number, sslCertificateCreate: SdkModels.SslCertificateCreate, ...others: any) => handleApiResponse(
    devopnessApi.applications.addSslCertificateToApplication(applicationId, sslCertificateCreate),
    ...others
  ),
  fetchSSLCertificate: (sslCertificateId: number, ...others: any) => handleApiResponse(
    devopnessApi.sslCertificates.getSslCertificate(sslCertificateId),
    ...others
  ),
}
