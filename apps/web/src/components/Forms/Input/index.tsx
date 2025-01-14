import React from 'react'

import { Container, InputText } from './styled'
import ErrorMessageComponent from 'src/components/ErrorMessage'
import { Label } from 'src/components/Forms'
import type { LabelProps } from 'src/components/Forms'
import { typedMemo } from 'src/utils/type-guards'
import { InputProps as DevopnessInputProps } from '@devopness/ui-react'
import { Input as DevopnessInput } from '@devopness/ui-react'

type InputProps = DevopnessInputProps & {
  /**
   * @deprecated use `ref` instead
   */
  inputref?: any
  /**
   * @deprecated use `labelProps` instead
   */
  label?: LabelProps
  /**
   * Props passed directly to input HTML element
   *
   * @override props, e.g: inputProps.type overrides props.type
   *
   * <Input type="text" inputProps={{type: 'number'}} /> // input type is number
   */
  inputProps?: DevopnessInputProps['inputProps'] & {
    /**
     * @deprecated use `ref` instead
     */
    ref?: React.Ref<HTMLInputElement>
  }
}

/**
 * Input Adapter Component
 *
 * Provides backwards compatibility for legacy code while transitioning to `@devopness/ui-react`.
 * Main adaptations:
 * - Supports multiple ref prop locations (root level ref, inputref, and inputProps.ref)
 * - Maintains legacy label prop support
 * - Preserves existing error message handling
 */
function Input({ ref, inputref, ...props }: InputProps) {
  const { ref: inputPropsRef, ...inputProps } = props.inputProps ?? {}
  return (
    <DevopnessInput
      {...props}
      labelProps={props.label}
      ref={ref ?? inputPropsRef ?? inputref}
    />
  )
}

const memoizedInput = typedMemo(Input)

export { memoizedInput as Input }
export type { InputProps }
export default memoizedInput
