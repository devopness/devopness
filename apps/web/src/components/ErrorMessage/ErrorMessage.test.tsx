import React from 'react'

import { render, screen } from 'tests-utils/custom-render'


import ErrorMessageComponent from '.'

describe('ErrorMessage', () => {
  it('renders correctly when passed "required" as type', () => {
    render(<ErrorMessageComponent error={{ type: 'required' }} />)

    const expectedText = screen.getByText('This field is required!')
    expect(expectedText).toBeInTheDocument()
  })

  it('render correctly when passed a message', () => {
    const message = 'error message'
    render(<ErrorMessageComponent error={{ message }} />)

    const expectedText = screen.getByText(message)
    expect(expectedText).toBeInTheDocument()
  })

  it('render correctly when passed an errors object with a message', () => {
    const message = 'error message'
    render(<ErrorMessageComponent error={{ errors: { message } }} />)

    const expectedText = screen.getByText(message)
    expect(expectedText).toBeInTheDocument()
  })

  it('render correctly when no error is passed as prop', () => {
    render(<ErrorMessageComponent error={undefined} />)

    const element = screen.getByTestId('error-message')
    expect(element.textContent).toEqual('')
  })

  it('render correctly a new class passed as prop', () => {
    const className = 'test'
    render(
      <ErrorMessageComponent
        error={undefined}
        className={className}
      />
    )

    const element = screen.getByTestId('error-message')
    expect(element.classList.contains(className)).toBeTruthy()
  })
})
