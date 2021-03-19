import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  addSSL: (
    applicationId: number,
    sslCertificateCreate: SdkModels.SslCertificateCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) => handleApiResponse(
    () => devopnessApi.applications.addSslCertificateToApplication(applicationId, sslCertificateCreate),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  fetchSSLCertificate: (
    sslCertificateId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) => handleApiResponse(
    () => devopnessApi.sslCertificates.getSslCertificate(sslCertificateId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  deleteSSL: (
    sslCertificateId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) => handleApiResponse(
    () => devopnessApi.sslCertificates.deleteSslCertificate(sslCertificateId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  )
}
