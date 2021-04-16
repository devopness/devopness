import React, { PropsWithChildren } from 'react'

const PublicWrapper = ({ children }: PropsWithChildren<unknown>) => {
  return <div>{children}</div>
}

export default PublicWrapper
