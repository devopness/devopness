// Note:
// This file is created temporarily to migrate react-hook-form to v7 incrementally

// TODO:
// Replace `src/hooks/useFormValues.ts`
// with this version once react-hook-form is migrated to v7 in every form
// and add delete this file

import type { FieldValues } from 'react-hook-form-v7'
import { useFormContext, useWatch } from 'react-hook-form-v7'

export function useFormValuesV7<TFieldValues extends FieldValues>() {
  const { getValues } = useFormContext<Partial<TFieldValues>>()

  return {
    ...useWatch<Partial<TFieldValues>>({}), // subscribe to form value updates
    ...getValues(), // merge in the latest values
  }
}
