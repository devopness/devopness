import React from 'react'
import { ProductFruits } from 'react-product-fruits'

import { useUser } from 'src/services/hooks/user/user'

function HelpCenter() {
  const { user } = useUser()

  if (!user) return null

  return (
    <ProductFruits
      workspaceCode={process.env.PRODUCT_FRUITS_WORKSPACE_ID}
      language="en"
      user={{
        username: user.name,
        email: user.email,
      }}
      lifeCycle="unmount"
    />
  )
}

export { HelpCenter }
