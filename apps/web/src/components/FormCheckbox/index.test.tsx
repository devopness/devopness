import React from 'react'

import { fireEvent, render, waitFor } from 'tests-utils/custom-render'

import '@testing-library/jest-dom'
import { FormCheckbox, FormCheckboxProps } from '.'

const mockPropsContent: FormCheckboxProps['content'] = [
  {
    text: 'I agree to the ',
  },
  {
    text: 'Terms of Service',
    link: 'https://devopness.com/terms-of-service',
    isExternalUrl: true,
  },
  {
    text: ' and ',
  },
  {
    text: 'Privacy Policy',
    link: 'https://devopness.com/privacy-policy',
    isExternalUrl: true,
  },
]
const mockPropsError: FormCheckboxProps['error'] = ''

const mockPropsFactory = ({
  content = mockPropsContent,
  error = mockPropsError,
}: Partial<FormCheckboxProps>): FormCheckboxProps => ({
  content,
  error,
})

describe('FormCheckbox', () => {
  it('should render correctly', () => {
    const mockedProps = mockPropsFactory({})
    const { getByText } = render(<FormCheckbox {...mockedProps} />)

    expect(getByText('I agree to the')).toBeInTheDocument()
    expect(getByText('I agree to the').tagName).toBe('P')

    expect(getByText('Terms of Service')).toBeInTheDocument()
    expect(getByText('Terms of Service').tagName).toBe('A')
    expect(getByText('Terms of Service').getAttribute('href')).toBe(
      mockedProps.content[1].link
    )
    expect(getByText('Terms of Service').getAttribute('target')).toBe('_blank')
    expect(getComputedStyle(getByText('Terms of Service')).color).toBe(
      'rgb(120, 110, 253)'
    )

    expect(getByText('and')).toBeInTheDocument()
    expect(getByText('and').tagName).toBe('P')

    expect(getByText('Privacy Policy')).toBeInTheDocument()
    expect(getByText('Privacy Policy').tagName).toBe('A')
    expect(getByText('Privacy Policy').getAttribute('href')).toBe(
      mockedProps.content[3].link
    )
    expect(getByText('Privacy Policy').getAttribute('target')).toBe('_blank')
    expect(getComputedStyle(getByText('Privacy Policy')).color).toBe(
      'rgb(120, 110, 253)'
    )
  })

  it('should render correctly with error', async () => {
    const mockedProps = mockPropsFactory({
      error: 'This field is required',
    })
    const { getByText, getByTestId } = render(<FormCheckbox {...mockedProps} />)

    expect(getByText('I agree to the')).toBeInTheDocument()
    expect(getByText('I agree to the').tagName).toBe('P')

    expect(getByText('Terms of Service')).toBeInTheDocument()
    expect(getByText('Terms of Service').tagName).toBe('A')
    expect(getByText('Terms of Service').getAttribute('href')).toBe(
      mockedProps.content[1].link
    )
    expect(getByText('Terms of Service').getAttribute('target')).toBe('_blank')
    expect(getComputedStyle(getByText('Terms of Service')).color).toBe(
      'rgb(120, 110, 253)'
    )

    expect(getByText('and')).toBeInTheDocument()
    expect(getByText('and').tagName).toBe('P')

    expect(getByText('Privacy Policy')).toBeInTheDocument()
    expect(getByText('Privacy Policy').tagName).toBe('A')
    expect(getByText('Privacy Policy').getAttribute('href')).toBe(
      mockedProps.content[3].link
    )
    expect(getByText('Privacy Policy').getAttribute('target')).toBe('_blank')
    expect(getComputedStyle(getByText('Privacy Policy')).color).toBe(
      'rgb(120, 110, 253)'
    )

    expect(getByText('This field is required')).toBeInTheDocument()
    expect(getByText('This field is required').tagName).toBe('P')
    expect(getComputedStyle(getByText('This field is required')).color).toBe(
      'rgb(253, 89, 92)'
    )

    expect(getByTestId('formcheckbox-checkbox')).toBeInTheDocument()
    expect(getComputedStyle(getByTestId('formcheckbox-checkbox')).color).toBe(
      'rgb(245, 0, 87)'
    )
  })

  it('should remove error when checkbox is checked', async () => {
    const mockedProps = mockPropsFactory({
      error: 'This field is required',
    })
    const { getByText, getByTestId, getByRole } = render(
      <FormCheckbox {...mockedProps} />
    )

    expect(getByText('I agree to the')).toBeInTheDocument()
    expect(getByText('I agree to the').tagName).toBe('P')

    expect(getByText('Terms of Service')).toBeInTheDocument()
    expect(getByText('Terms of Service').tagName).toBe('A')
    expect(getByText('Terms of Service').getAttribute('href')).toBe(
      mockedProps.content[1].link
    )
    expect(getByText('Terms of Service').getAttribute('target')).toBe('_blank')
    expect(getComputedStyle(getByText('Terms of Service')).color).toBe(
      'rgb(120, 110, 253)'
    )

    expect(getByText('and')).toBeInTheDocument()
    expect(getByText('and').tagName).toBe('P')

    expect(getByText('Privacy Policy')).toBeInTheDocument()
    expect(getByText('Privacy Policy').tagName).toBe('A')
    expect(getByText('Privacy Policy').getAttribute('href')).toBe(
      mockedProps.content[3].link
    )
    expect(getByText('Privacy Policy').getAttribute('target')).toBe('_blank')
    expect(getComputedStyle(getByText('Privacy Policy')).color).toBe(
      'rgb(120, 110, 253)'
    )

    expect(getByText('This field is required')).toBeInTheDocument()
    expect(getByText('This field is required').tagName).toBe('P')
    expect(getComputedStyle(getByText('This field is required')).color).toBe(
      'rgb(253, 89, 92)'
    )

    expect(getByTestId('formcheckbox-checkbox')).toBeInTheDocument()
    expect(getComputedStyle(getByTestId('formcheckbox-checkbox')).color).toBe(
      'rgb(245, 0, 87)'
    )

    fireEvent.click(getByRole('checkbox'))

    await waitFor(() => {
      expect(getByText('I agree to the')).toBeInTheDocument()
      expect(getByText('I agree to the').tagName).toBe('P')

      expect(getByText('Terms of Service')).toBeInTheDocument()
      expect(getByText('Terms of Service').tagName).toBe('A')
      expect(getByText('Terms of Service').getAttribute('href')).toBe(
        mockedProps.content[1].link
      )
      expect(getByText('Terms of Service').getAttribute('target')).toBe(
        '_blank'
      )
      expect(getComputedStyle(getByText('Terms of Service')).color).toBe(
        'rgb(120, 110, 253)'
      )

      expect(getByText('and')).toBeInTheDocument()
      expect(getByText('and').tagName).toBe('P')

      expect(getByText('Privacy Policy')).toBeInTheDocument()
      expect(getByText('Privacy Policy').tagName).toBe('A')
      expect(getByText('Privacy Policy').getAttribute('href')).toBe(
        mockedProps.content[3].link
      )
      expect(getByText('Privacy Policy').getAttribute('target')).toBe('_blank')
      expect(getComputedStyle(getByText('Privacy Policy')).color).toBe(
        'rgb(120, 110, 253)'
      )

      expect(() => getByText('This field is required')).toThrow()
      expect(getByTestId('formcheckbox-checkbox')).toBeInTheDocument()
      expect(getComputedStyle(getByTestId('formcheckbox-checkbox')).color).toBe(
        'rgb(120, 110, 253)'
      )
    })
  })
})
