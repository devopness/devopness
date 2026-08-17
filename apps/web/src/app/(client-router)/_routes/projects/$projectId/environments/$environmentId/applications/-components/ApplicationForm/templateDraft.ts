import type { OptionProps } from 'src/components/Forms'

type TemplateDraft = {
  setup_mode?: 'custom' | 'template'
  template_id?: string
  template_inputs?: Record<
    string,
    string | number | OptionProps<number | string> | null
  >
}

/**
 * Persist the template draft in session storage because this state only needs
 * to survive the credential redirect within the current tab.
 *
 * We intentionally avoid localStorage so stale template state does not survive
 * browser restarts or leak into a later add-application attempt.
 *
 * TODO: if we re-enable the credential round-trip for template applications,
 * store enough context here to resume the chosen template after the GitHub app
 * installation returns to Devopness.
 */
const templateDraftStorageKey =
  'devopness:add-application:template-configure-draft'

/**
 * Store the template draft in session storage so the add flow can resume after
 * a redirect without losing the selected template or its inputs.
 */
function saveTemplateDraft(draft: TemplateDraft) {
  window.sessionStorage.setItem(templateDraftStorageKey, JSON.stringify(draft))
}

/**
 * Read the saved template draft once and consume it immediately.
 *
 * Consuming the draft avoids stale template state from leaking into a later
 * add-application attempt in the same browser session.
 */
function readTemplateDraft(): TemplateDraft | undefined {
  const rawDraft = window.sessionStorage.getItem(templateDraftStorageKey)

  if (!rawDraft) return undefined

  window.sessionStorage.removeItem(templateDraftStorageKey)

  try {
    const parsedDraft = JSON.parse(rawDraft) as TemplateDraft

    return parsedDraft
  } catch {
    return undefined
  }
}

export type { TemplateDraft }
export { readTemplateDraft, saveTemplateDraft }
