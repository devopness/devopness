import type React from 'react'

import { typedMemo } from 'src/utils/type-guards'

interface ConditionalWrapperProps {
  condition: unknown
  wrapper: (children: React.ReactNode) => JSX.Element
  children: JSX.Element
}

const ConditionalWrapper = ({
  condition,
  wrapper,
  children,
}: ConditionalWrapperProps) => (condition ? wrapper(children) : children)

export default typedMemo(ConditionalWrapper)
