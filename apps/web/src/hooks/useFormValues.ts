import type { FieldValues } from 'react-hook-form'
import { useFormContext, useWatch } from 'react-hook-form'

export function useFormValues<TFieldValues extends FieldValues>() {
  const { getValues } = useFormContext<Partial<TFieldValues>>()

  return {
    ...useWatch<Partial<TFieldValues>>({}), // subscribe to form value updates
    ...getValues(), // always merge with latest form values
  }
}
