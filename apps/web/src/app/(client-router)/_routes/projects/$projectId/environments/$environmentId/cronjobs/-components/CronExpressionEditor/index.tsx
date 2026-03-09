import { useEffect, useState } from 'react'
import type { OptionProps } from 'src/components/Forms'
import { Autocomplete as InputAutoComplete } from 'src/components/Forms/Input/Autocomplete'
import getHumanReadableCronFrequency from 'src/utils/getHumanReadableCronFrequency'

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
}

export default function CronExpressionEditor({
  value,
  options,
  setInputValue,
  controllerProps,
}: CronExpressionEditorProps) {
  const [
    cron,
    setCron,
  ] = useState(() => {
    if (typeof value === 'string') return value
    return value?.value || ''
  })

  const [
    error,
    setError,
  ] = useState('')
  const [
    description,
    setDescription,
  ] = useState('')

  useEffect(() => {
    const newValue = typeof value === 'string' ? value : value?.value || ''
    setCron(newValue)
  }, [
    value,
  ])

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
  }, [
    cron,
  ])

  return (
    <Wrapper>
      <InputAutoComplete
        autocompleteProps={{
          value: cron,
          options: options,
          onChange: (_, data: OptionProps<string>) => {
            if (!data) {
              return
            }

            setCron(data.value)
            setInputValue(data.value)
          },
          onInputChange: (_, data: string) => {
            setCron(data)
            setInputValue(data)
          },
          ...controllerProps,
        }}
        inputProps={{
          value: cron,
          ...controllerProps,
        }}
      />

      {description && !error && <Description>{description}</Description>}
      {error && <Error>{error}</Error>}
    </Wrapper>
  )
}
