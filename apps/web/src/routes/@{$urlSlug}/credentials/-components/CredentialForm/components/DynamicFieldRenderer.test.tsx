import { FormProvider, useForm } from 'react-hook-form-v7'
import { render, screen } from 'tests-utils/custom-render'

import { DynamicFieldRenderer } from './DynamicFieldRenderer'
import type { InputSetting } from './DynamicFieldRenderer'

// Test wrapper that provides form context
function TestWrapper({ children }: { children: React.ReactNode }) {
  const methods = useForm()
  return <FormProvider {...methods}>{children}</FormProvider>
}

// Helper to create InputSetting objects for tests with sensible defaults
function createInputSetting(
  partial: Partial<InputSetting> &
    Pick<InputSetting, 'name' | 'name_human_readable'>
): InputSetting {
  return {
    name: partial.name,
    name_human_readable: partial.name_human_readable,
    sensitive: partial.sensitive ?? false,
    default_value: partial.default_value ?? null,
    validation: partial.validation,
  } as InputSetting
}

describe('DynamicFieldRenderer', () => {
  describe('field filtering', () => {
    it('filters out hidden fields', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'visible_field',
          name_human_readable: 'Visible Field',
          validation: { type: 'string' },
        }),
        createInputSetting({
          name: 'hidden_field',
          name_human_readable: 'Hidden Field',
          validation: { type: 'string', hidden: true },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      expect(screen.getByText('Visible Field')).toBeInTheDocument()
      expect(screen.queryByText('Hidden Field')).not.toBeInTheDocument()
    })

    it('renders all visible fields when none are hidden', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'field1',
          name_human_readable: 'Field 1',
          validation: { type: 'string' },
        }),
        createInputSetting({
          name: 'field2',
          name_human_readable: 'Field 2',
          validation: { type: 'string' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      expect(screen.getByText('Field 1')).toBeInTheDocument()
      expect(screen.getByText('Field 2')).toBeInTheDocument()
    })
  })

  describe('field type inference', () => {
    it('renders text input for string validation type', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'text_field',
          name_human_readable: 'Text Field',
          validation: { type: 'string' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByRole('textbox', { name: 'Text Field' })
      expect(input).toHaveAttribute('type', 'text')
    })

    it('renders number input for integer validation type', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'number_field',
          name_human_readable: 'Number Field',
          validation: { type: 'integer' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByRole('spinbutton', { name: 'Number Field' })
      expect(input).toHaveAttribute('type', 'number')
    })

    it('renders textarea for text validation type', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'textarea_field',
          name_human_readable: 'Textarea Field',
          validation: { type: 'text' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      expect(screen.getByText('Textarea Field')).toBeInTheDocument()
      const textarea = screen.getByRole('textbox')
      expect(textarea.tagName).toBe('TEXTAREA')
      expect(textarea).toHaveAttribute('name', 'textarea_field')
    })

    it('renders checkbox for boolean validation type', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'checkbox_field',
          name_human_readable: 'Checkbox Field',
          validation: { type: 'boolean' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toBeInTheDocument()
      expect(screen.getByText('Checkbox Field')).toBeInTheDocument()
    })

    it('defaults to text input when validation type is not defined', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'default_field',
          name_human_readable: 'Default Field',
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByRole('textbox', { name: 'Default Field' })
      expect(input.tagName).toBe('INPUT')
      expect(input).toHaveAttribute('type', 'text')
    })
  })

  describe('sensitive fields', () => {
    it('renders password input for sensitive string fields', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'password_field',
          name_human_readable: 'Password Field',
          validation: { type: 'string' },
          sensitive: true,
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Password Field')
      expect(input).toHaveAttribute('type', 'password')
      expect(input).toHaveAttribute('autocomplete', 'new-password')
    })

    it('renders password input for sensitive integer fields', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'sensitive_number',
          name_human_readable: 'Sensitive Number',
          validation: { type: 'integer' },
          sensitive: true,
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Sensitive Number')
      expect(input).toHaveAttribute('type', 'password')
      expect(input).toHaveAttribute('autocomplete', 'new-password')
    })

    it('renders text input with autocomplete off for non-sensitive fields', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'regular_field',
          name_human_readable: 'Regular Field',
          validation: { type: 'string' },
          sensitive: false,
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Regular Field')
      expect(input).toHaveAttribute('type', 'text')
      expect(input).toHaveAttribute('autocomplete', 'off')
    })
  })

  describe('default values', () => {
    it('renders text input with default value', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'field_with_default',
          name_human_readable: 'Field With Default',
          validation: { type: 'string' },
          default_value: 'default text',
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText(
        'Field With Default'
      ) as HTMLInputElement
      expect(input.defaultValue).toBe('default text')
    })

    it('renders textarea with default value', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'textarea_with_default',
          name_human_readable: 'Textarea With Default',
          validation: { type: 'text' },
          default_value: 'default textarea content',
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      expect(screen.getByText('Textarea With Default')).toBeInTheDocument()
      const textarea = screen.getByRole('textbox') as HTMLTextAreaElement
      expect(textarea.defaultValue).toBe('default textarea content')
    })

    it('renders number input with default value', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'number_with_default',
          name_human_readable: 'Number With Default',
          validation: { type: 'integer' },
          default_value: '42',
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText(
        'Number With Default'
      ) as HTMLInputElement
      expect(input.defaultValue).toBe('42')
    })

    it('renders checkbox as checked when default value is "true"', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'checkbox_true',
          name_human_readable: 'Checkbox True',
          validation: { type: 'boolean' },
          default_value: 'true',
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const checkbox = screen.getByRole('checkbox') as HTMLInputElement
      expect(checkbox.checked).toBe(true)
    })

    it('renders checkbox as unchecked when default value is not "true"', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'checkbox_false',
          name_human_readable: 'Checkbox False',
          validation: { type: 'boolean' },
          default_value: 'false',
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const checkbox = screen.getByRole('checkbox') as HTMLInputElement
      expect(checkbox.checked).toBe(false)
    })

    it('renders checkbox as unchecked when default value is null', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'checkbox_null',
          name_human_readable: 'Checkbox Null',
          validation: { type: 'boolean' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const checkbox = screen.getByRole('checkbox') as HTMLInputElement
      expect(checkbox.checked).toBe(false)
    })

    it('renders empty string as default when no default value provided for text input', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'no_default',
          name_human_readable: 'No Default',
          validation: { type: 'string' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('No Default') as HTMLInputElement
      expect(input.defaultValue).toBe('')
    })
  })

  describe('placeholders', () => {
    it('renders input with placeholder from placeholdersByFieldName', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'field_with_placeholder',
          name_human_readable: 'Field With Placeholder',
          validation: { type: 'string' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer
            inputSettings={inputSettings}
            placeholdersByFieldName={{
              field_with_placeholder: 'Enter value here',
            }}
          />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Field With Placeholder')
      expect(input).toHaveAttribute('placeholder', 'Enter value here')
    })

    it('renders textarea with placeholder from placeholdersByFieldName', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'textarea_with_placeholder',
          name_human_readable: 'Textarea With Placeholder',
          validation: { type: 'text' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer
            inputSettings={inputSettings}
            placeholdersByFieldName={{
              textarea_with_placeholder: 'Enter multiline text',
            }}
          />
        </TestWrapper>
      )

      expect(screen.getByText('Textarea With Placeholder')).toBeInTheDocument()
      const textarea = screen.getByRole('textbox')
      expect(textarea).toHaveAttribute('placeholder', 'Enter multiline text')
    })

    it('renders input without placeholder when not in placeholdersByFieldName', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'field_without_placeholder',
          name_human_readable: 'Field Without Placeholder',
          validation: { type: 'string' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Field Without Placeholder')
      expect(input).not.toHaveAttribute('placeholder')
    })
  })

  describe('validation rules - required', () => {
    it('renders field with required validation configured', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'required_field',
          name_human_readable: 'Required Field',
          validation: { type: 'string', required: true },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Required Field')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('name', 'required_field')
    })

    it('renders field without required validation when validation.required is false', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'optional_field',
          name_human_readable: 'Optional Field',
          validation: { type: 'string', required: false },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Optional Field')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('name', 'optional_field')
    })
  })

  describe('validation rules - min/max for string types', () => {
    it('renders string field with minLength validation configured', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'string_min',
          name_human_readable: 'String Min',
          validation: { type: 'string', min: 5 },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('String Min')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'text')
    })

    it('renders string field with maxLength validation configured', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'string_max',
          name_human_readable: 'String Max',
          validation: { type: 'string', max: 100 },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('String Max')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'text')
    })

    it('renders textarea field with minLength validation configured', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'textarea_min',
          name_human_readable: 'Textarea Min',
          validation: { type: 'text', min: 10 },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      expect(screen.getByText('Textarea Min')).toBeInTheDocument()
      const textarea = screen.getByRole('textbox')
      expect(textarea.tagName).toBe('TEXTAREA')
    })

    it('renders textarea field with maxLength validation configured', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'textarea_max',
          name_human_readable: 'Textarea Max',
          validation: { type: 'text', max: 500 },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      expect(screen.getByText('Textarea Max')).toBeInTheDocument()
      const textarea = screen.getByRole('textbox')
      expect(textarea.tagName).toBe('TEXTAREA')
    })

    it('renders string field with both min and max validation configured', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'string_min_max',
          name_human_readable: 'String Min Max',
          validation: { type: 'string', min: 5, max: 50 },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('String Min Max')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'text')
    })
  })

  describe('validation rules - min/max for number types', () => {
    it('renders number field with min validation configured', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'number_min',
          name_human_readable: 'Number Min',
          validation: { type: 'integer', min: 1 },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Number Min')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'number')
    })

    it('renders number field with max validation configured', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'number_max',
          name_human_readable: 'Number Max',
          validation: { type: 'integer', max: 100 },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Number Max')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'number')
    })

    it('renders number field with both min and max validation configured', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'number_min_max',
          name_human_readable: 'Number Min Max',
          validation: { type: 'integer', min: 1, max: 999 },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Number Min Max')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'number')
    })
  })

  describe('validation rules - edge cases', () => {
    it('renders number field with min validation set to 0', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'zero_min',
          name_human_readable: 'Zero Min',
          validation: { type: 'integer', min: 0 },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Zero Min')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'number')
    })

    it('renders number field without min validation when validation.min is undefined', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'no_min',
          name_human_readable: 'No Min',
          validation: { type: 'integer' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('No Min')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'number')
    })

    it('renders number field without max validation when validation.max is undefined', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'no_max',
          name_human_readable: 'No Max',
          validation: { type: 'integer' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      const input = screen.getByLabelText('No Max')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'number')
    })
  })

  describe('field rendering - multiple fields', () => {
    it('renders multiple fields with different types correctly', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'username',
          name_human_readable: 'Username',
          validation: { type: 'string', required: true },
        }),
        createInputSetting({
          name: 'api_key',
          name_human_readable: 'API Key',
          validation: { type: 'string', required: true },
          sensitive: true,
        }),
        createInputSetting({
          name: 'port',
          name_human_readable: 'Port',
          validation: { type: 'integer', min: 1, max: 65535 },
        }),
        createInputSetting({
          name: 'description',
          name_human_readable: 'Description',
          validation: { type: 'text' },
        }),
        createInputSetting({
          name: 'enabled',
          name_human_readable: 'Enabled',
          validation: { type: 'boolean' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      expect(screen.getByLabelText('Username')).toHaveAttribute('type', 'text')
      expect(screen.getByLabelText('API Key')).toHaveAttribute(
        'type',
        'password'
      )
      expect(screen.getByLabelText('Port')).toHaveAttribute('type', 'number')

      expect(screen.getByText('Description')).toBeInTheDocument()
      const textareas = screen.getAllByRole('textbox')
      const description = textareas.find(
        (el) => el.getAttribute('name') === 'description'
      )
      expect(description?.tagName).toBe('TEXTAREA')

      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })
  })

  describe('component props interface', () => {
    it('renders with inputSettings only (placeholdersByFieldName is optional)', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'field',
          name_human_readable: 'Field',
          validation: { type: 'string' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={inputSettings} />
        </TestWrapper>
      )

      expect(screen.getByLabelText('Field')).toBeInTheDocument()
    })

    it('renders with empty inputSettings array', () => {
      render(
        <TestWrapper>
          <DynamicFieldRenderer inputSettings={[]} />
        </TestWrapper>
      )

      expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
      expect(screen.queryByRole('spinbutton')).not.toBeInTheDocument()
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    })

    it('renders with empty placeholdersByFieldName', () => {
      const inputSettings: InputSetting[] = [
        createInputSetting({
          name: 'field',
          name_human_readable: 'Field',
          validation: { type: 'string' },
        }),
      ]

      render(
        <TestWrapper>
          <DynamicFieldRenderer
            inputSettings={inputSettings}
            placeholdersByFieldName={{}}
          />
        </TestWrapper>
      )

      const input = screen.getByLabelText('Field')
      expect(input).not.toHaveAttribute('placeholder')
    })
  })
})
