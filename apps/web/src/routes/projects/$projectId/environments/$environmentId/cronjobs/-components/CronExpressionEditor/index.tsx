import { useEffect, useState } from 'react'
import getHumanReadableCronFrequency from 'src/utils/getHumanReadableCronFrequency'
import { Autocomplete, type InputProps } from '@devopness/ui-react'

import { Description, Error, Wrapper } from './styled'

interface SelectOption {
  label: string
  value: string
}

interface CronExpressionEditorProps {
  value: string | SelectOption
  options: SelectOption[]
  setInputValue: (data: string) => void
  controllerProps: any
  /** Form validation error (e.g. from react-hook-form `fieldState.error`) */
  fieldError?: InputProps['error']
}

export default function CronExpressionEditor({
  value,
  options,
  setInputValue,
  controllerProps,
  fieldError,
}: CronExpressionEditorProps) {
  const [cron, setCron] = useState(() => {
    if (typeof value === 'string') return value
    return value?.value || ''
  })

  const [error, setError] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    const newValue = typeof value === 'string' ? value : value?.value || ''
    setCron(newValue)
  }, [value])

  useEffect(() => {
    if (!cron) {
      setDescription('')
      setError('')
      return
    }

    const humanReadable = getHumanReadableCronFrequency(cron)

    if (!humanReadable.ok) {
      setError(humanReadable.error)
      setDescription('')
      return
    }

    setDescription(humanReadable.value)
    setError('')
  }, [cron])

  return (
    <Wrapper>
      <Autocomplete
        autocompleteProps={{
          value: cron,
          options: options,
          getOptionLabel: (option) =>
            typeof option === 'string'
              ? option
              : (option as SelectOption).value,
          renderOption: (props, option) => (
            <li {...props}>
              {typeof option === 'string'
                ? option
                : (option as SelectOption).label}
            </li>
          ),
          onChange: (_, data) => {
            if (!data) {
              return
            }

            const nextValue =
              typeof data === 'string' ? data : (data as SelectOption).value
            setCron(nextValue)
            setInputValue(nextValue)
          },
          onInputChange: (_, data: string, reason) => {
            if (reason !== 'input') {
              return
            }
            setCron(data)
            setInputValue(data)
          },
          ...controllerProps,
        }}
        inputProps={{
          value: cron,
          error: fieldError,
          ...controllerProps,
        }}
      />

      {description && !error && <Description>{description}</Description>}
      {error && <Error>{error}</Error>}
    </Wrapper>
  )
}
