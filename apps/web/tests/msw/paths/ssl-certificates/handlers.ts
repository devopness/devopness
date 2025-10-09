import { http, HttpResponse } from 'msw'

import { sslCertificateResponseMock } from './responseMocks'

export const getSslCertificateById = http.get(
  `${process.env.DEVOPNESS_URL_API}/ssl-certificates/:sslCertificateId`,
  ({ params }) => {
    switch (params.sslCertificateId) {
      case '1':
        return HttpResponse.json(
          {
            ...sslCertificateResponseMock,
          },
          {
            status: 200,
          }
        )

      default:
        return HttpResponse.json(
          {},
          {
            status: 404,
          }
        )
    }
  }
)
