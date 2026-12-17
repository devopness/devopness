import { fireEvent, render, screen } from '@testing-library/react'

import { SignupConsent } from './SignupConsent'

const CONSENT_MESSAGE = 'Check the box to agree to the terms.'

function SignupFixture({
  onSocial = jest.fn(),
  onSubmit = jest.fn(),
  showConsent = true,
}: {
  onSocial?: () => void
  onSubmit?: () => void
  showConsent?: boolean
}) {
  return (
    <SignupConsent>
      <button
        className="cl-socialButtonsBlockButton"
        onClick={onSocial}
      >
        <span>GitHub</span>
      </button>
      <button
        className="cl-socialButtonsIconButton"
        onClick={onSocial}
      >
        Google
      </button>
      <form
        aria-label="Sign up"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        {showConsent && (
          <label>
            <input
              type="checkbox"
              name="legalAccepted"
              required
            />
            I agree to the terms
          </label>
        )}
        <button
          className="cl-formButtonPrimary"
          type="submit"
        >
          Create account
        </button>
        <a href="#signin">Sign in</a>
      </form>
    </SignupConsent>
  )
}

describe('SignupConsent', () => {
  it.each(['GitHub', 'Google', 'Create account'])(
    'blocks %s and focuses the unchecked terms box',
    (name) => {
      const onSocial = jest.fn()
      const onSubmit = jest.fn()
      render(
        <SignupFixture
          onSocial={onSocial}
          onSubmit={onSubmit}
        />
      )

      fireEvent.click(screen.getByRole('button', { name }))

      const checkbox = screen.getByRole('checkbox') as HTMLInputElement
      expect(onSocial).not.toHaveBeenCalled()
      expect(onSubmit).not.toHaveBeenCalled()
      expect(checkbox).toHaveFocus()
      expect(checkbox.validationMessage).toBe(CONSENT_MESSAGE)
    }
  )

  it('blocks a form submission without a button click', () => {
    const onSubmit = jest.fn()
    render(<SignupFixture onSubmit={onSubmit} />)

    fireEvent.submit(screen.getByRole('form'))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('checkbox')).toHaveFocus()
  })

  it.each(['GitHub', 'Google'])(
    'clears the error and allows %s sign-up after consent',
    (name) => {
      const onSocial = jest.fn()
      render(<SignupFixture onSocial={onSocial} />)
      const checkbox = screen.getByRole('checkbox') as HTMLInputElement
      fireEvent.click(screen.getByRole('button', { name }))

      fireEvent.click(checkbox)
      fireEvent.click(screen.getByRole('button', { name }))

      expect(checkbox.checked).toBe(true)
      expect(checkbox.validationMessage).toBe('')
      expect(onSocial).toHaveBeenCalledTimes(1)
    }
  )

  it('allows email sign-up after consent is given', () => {
    const onSubmit = jest.fn()
    render(<SignupFixture onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole('checkbox'))

    fireEvent.submit(screen.getByRole('form'))

    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('requires consent again after the checkbox is cleared', () => {
    const onSocial = jest.fn()
    render(<SignupFixture onSocial={onSocial} />)
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByRole('checkbox'))

    fireEvent.click(screen.getByText('GitHub'))

    expect(onSocial).not.toHaveBeenCalled()
    expect(screen.getByRole('checkbox')).toHaveFocus()
  })

  it('does not interfere with later signup steps without a terms box', () => {
    const onSubmit = jest.fn()
    render(
      <SignupFixture
        showConsent={false}
        onSubmit={onSubmit}
      />
    )

    fireEvent.submit(screen.getByRole('form'))

    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('leaves navigation links usable when consent is missing', () => {
    render(<SignupFixture />)
    const event = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    })

    fireEvent(screen.getByRole('link', { name: 'Sign in' }), event)

    expect(event.defaultPrevented).toBe(false)
    expect(screen.getByRole('checkbox')).not.toHaveFocus()
  })
})
