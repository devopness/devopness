import type { FormEvent, MouseEvent, PropsWithChildren } from 'react'

const CONSENT_MESSAGE = 'Check the box to agree to the terms.'

function SignupConsent({ children }: PropsWithChildren) {
  const requireConsent = (
    event: FormEvent<HTMLDivElement> | MouseEvent<HTMLDivElement>
  ) => {
    const checkbox = event.currentTarget.querySelector<HTMLInputElement>(
      'input[name="legalAccepted"]'
    )

    if (!checkbox) return
    if (checkbox.checked) {
      checkbox.setCustomValidity('')
      return
    }

    if (event.type === 'click') {
      const target = event.target
      if (
        !(target instanceof Element) ||
        !target.closest(
          'button.cl-socialButtonsBlockButton, button.cl-socialButtonsIconButton, button.cl-formButtonPrimary, button[type="submit"]'
        )
      ) {
        return
      }
    }

    // Clerk's social buttons bypass form validation, so block them before
    // their handlers can start OAuth without the displayed consent.
    event.preventDefault()
    event.stopPropagation()
    checkbox.setCustomValidity(CONSENT_MESSAGE)
    checkbox.focus()
    checkbox.reportValidity()
  }

  return (
    <div
      onClickCapture={requireConsent}
      onSubmitCapture={requireConsent}
    >
      {children}
    </div>
  )
}

export { SignupConsent }
