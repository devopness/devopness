import type { OptionProps } from 'src/components/Forms'

export type FormValues = {
  name: string
  operation: OptionProps<string>
  maxParallelActions: string
}
