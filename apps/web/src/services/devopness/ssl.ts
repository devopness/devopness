import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  addSSL: (
    applicationId: number,
    sslCertificateCreate: SdkModels.SslCertificateApplicationCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.applications.addApplicationSslCertificate(
          applicationId,
          sslCertificateCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchSSLCertificate: (
    sslCertificateId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.sslCertificates.getSslCertificate(sslCertificateId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  deleteSSL: (
    sslCertificateId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.sslCertificates.deleteSslCertificate(sslCertificateId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
