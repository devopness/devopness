import { readTemplateDraft, saveTemplateDraft } from './templateDraft'

describe('templateDraft', () => {
  beforeEach(() => {
    window.sessionStorage.clear()
  })

  it('stores and consumes the template draft from session storage', () => {
    saveTemplateDraft({
      setup_mode: 'template',
      template_id: 'hermes-ai-agent',
      template_inputs: {
        application_name: 'hermes-agent',
      },
    })

    expect(readTemplateDraft()).toEqual({
      setup_mode: 'template',
      template_id: 'hermes-ai-agent',
      template_inputs: {
        application_name: 'hermes-agent',
      },
    })

    expect(readTemplateDraft()).toBeUndefined()
  })
})
