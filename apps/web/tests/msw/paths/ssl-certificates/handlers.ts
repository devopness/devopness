import { rest } from 'msw'

import { sslCertificateResponseMock } from './responseMocks'

export const getSslCertificateById = rest.get(
  `${process.env.DEVOPNESS_URL_API}/ssl-certificates/:sslCertificateId`,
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
