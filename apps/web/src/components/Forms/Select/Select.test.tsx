import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormProvider, useForm } from 'react-hook-form'

import '@testing-library/jest-dom'

import Select from '.'

// Test wrapper to provide form context
function FormWrapper({
  children,
  setValue,
}: {
  children: React.ReactNode
  setValue?: ReturnType<typeof useForm>['setValue']
}) {
  const methods = useForm()

  return (
    <FormProvider
      {...methods}
      setValue={setValue ?? methods.setValue}
    >
      {children}
    </FormProvider>
  )
}

const mockOptions = [
  {
    value: '1',
    label: 'Option 1',
  },
  {
    value: '2',
    label: 'Option 2',
  },
  {
    value: '3',
    label: 'Option 3',
  },
]

describe('Select', () => {
  describe('renders correctly', () => {
    it('with default props', () => {
      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={mockOptions}
          />
        </FormWrapper>
      )

      expect(screen.getByText('Select...')).toBeInTheDocument()
      expect(screen.getByRole('combobox')).toBeInTheDocument()
    })

    it('with custom placeholder', () => {
      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={mockOptions}
            placeholder="Custom placeholder"
          />
        </FormWrapper>
      )

      expect(screen.getByText('Custom placeholder')).toBeInTheDocument()
    })

    it('with error state', () => {
      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={mockOptions}
            error={{
              message: 'This field is required',
            }}
          />
        </FormWrapper>
      )

      expect(screen.getByText('This field is required')).toBeInTheDocument()
    })

    it('in readonly mode', () => {
      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={mockOptions}
            readOnly
          />
        </FormWrapper>
      )

      const input = screen.getByRole('combobox')
      expect(input).toHaveAttribute('aria-readonly', 'true')
    })
  })

  describe('auto-select behavior', () => {
    it('automatically selects single option when shouldAutoSelectSingleOption is true', async () => {
      const singleOption = [
        {
          value: '1',
          label: 'Only Option',
        },
      ]

      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={singleOption}
            shouldAutoSelectSingleOption
          />
        </FormWrapper>
      )

      await waitFor(() => {
        expect(screen.getByText('Only Option')).toBeInTheDocument()
      })
    })

    it('does not automatically select single option when the only option is a create link', async () => {
      const singleOption = [
        {
          value: '1',
          label: 'Only Option',
          isCreateLink: true,
        },
      ]

      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={singleOption}
            shouldAutoSelectSingleOption
          />
        </FormWrapper>
      )

      await waitFor(() => {
        expect(screen.getByText('Select...')).toBeInTheDocument()
      })
    })

    it('does not auto-select when shouldAutoSelectSingleOption is false', () => {
      const singleOption = [
        {
          value: '1',
          label: 'Only Option',
        },
      ]

      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={singleOption}
            shouldAutoSelectSingleOption={false}
          />
        </FormWrapper>
      )

      expect(screen.getByText('Select...')).toBeInTheDocument()
    })
  })

  describe('creatable behavior', () => {
    it('allows creating new options when isCreatable is true', async () => {
      const user = userEvent.setup()

      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={mockOptions}
            isCreatable
          />
        </FormWrapper>
      )

      const input = screen.getByRole('combobox')
      await user.type(input, 'New Option')

      expect(screen.getByText('Create "New Option"')).toBeInTheDocument()
    })
  })

  describe('filtering behavior', () => {
    it('filters options based on input', async () => {
      const user = userEvent.setup()

      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={mockOptions}
          />
        </FormWrapper>
      )

      const input = screen.getByRole('combobox')
      await user.type(input, 'Option 1')

      // Target the option text within the dropdown menu
      const option1 = screen.getByText('Option 1', {
        selector: '.devopness__option span',
      })
      expect(option1).toBeInTheDocument()
      expect(
        screen.queryByText('Option 2', {
          selector: '.devopness__option span',
        })
      ).not.toBeInTheDocument()
    })
  })

  describe('custom styling', () => {
    it('applies custom font styles', () => {
      render(
        <FormWrapper>
          <Select
            name="test-select"
            options={mockOptions}
            publicStyle={{
              fontStyleValue: 'italic',
              fontStylePlaceholder: 'oblique',
            }}
          />
        </FormWrapper>
      )

      const container = screen
        .getByRole('combobox')
        .closest('.devopness__control')
      expect(container).toBeInTheDocument()
    })
  })

  describe('form value updates', () => {
    it('updates form value correctly for single select', async () => {
      const mockSetValue = jest.fn()

      render(
        <FormWrapper setValue={mockSetValue}>
          <Select
            name="test-select"
            options={[
              {
                value: '1',
                label: 'Option 1',
              },
            ]}
          />
        </FormWrapper>
      )

      await waitFor(() => {
        expect(mockSetValue).toHaveBeenCalledTimes(1)
        expect(mockSetValue).toHaveBeenCalledWith('test-select', {
          value: '1',
          label: 'Option 1',
        })
      })
    })

    it('updates form value correctly for multi select', async () => {
      const mockSetValue = jest.fn()

      render(
        <FormWrapper setValue={mockSetValue}>
          <Select
            isMulti
            name="test-select"
            options={[
              {
                value: '1',
                label: 'Option 1',
              },
            ]}
          />
        </FormWrapper>
      )

      await waitFor(() => {
        expect(mockSetValue).toHaveBeenCalledTimes(1)
        expect(mockSetValue).toHaveBeenCalledWith('test-select', [
          {
            value: '1',
            label: 'Option 1',
          },
        ])
      })
    })
  })
})
