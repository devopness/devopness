import { rest } from 'msw'

import { sslCertificateResponseMock } from './responseMocks'

export const getSslCertificateById = rest.get(
  `${process.env.API_BASE_URL}/ssl-certificates/:sslCertificateId`,
  (req, res, ctx) => {
    switch (req.params.sslCertificateId) {
      case '1':
        return res(
          ctx.status(200),
          ctx.json({
            ...sslCertificateResponseMock,
          })
        )

      default:
        return res(ctx.status(404), ctx.json({}))
    }
  }
)
