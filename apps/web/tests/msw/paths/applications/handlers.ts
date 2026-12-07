import { http, HttpResponse } from 'msw'

import { buildMockUrl } from '../buildMockUrl'

const applyTemplateEnvironmentApplication = http.post(
  buildMockUrl('environments/:environmentId/applications/apply-template'),
  async ({ request }) => {
    const body = (await request.json()) as {
      template_id?: string
      template_inputs?: Record<string, unknown>
    }

    if (!body.template_id) {
      return HttpResponse.json(
        {
          message: 'The given data was invalid.',
          errors: {
            template_id: ['Provide exactly one of template_id or template.'],
          },
        },
        {
          status: 422,
        }
      )
    }

    return HttpResponse.json(
      {
        id: 101,
        name:
          typeof body.template_inputs?.application_name === 'string'
            ? body.template_inputs.application_name
            : body.template_id,
      },
      {
        status: 201,
      }
    )
  }
)

export { applyTemplateEnvironmentApplication }
