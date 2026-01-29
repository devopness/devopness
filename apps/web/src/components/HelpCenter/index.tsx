import React, { useEffect } from 'react'
import Draggable from 'react-draggable'
import { ProductFruits } from 'react-product-fruits'

import { ChecklistContainer, ChecklistLaunch, Hidden, Text } from './styled'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import iconLoader from 'src/helpers/iconLoader'
import { useUser } from 'src/services/hooks/user/user'

const checklistContainerId = 'checklist-container'
const hiddenContainerId = 'hidden-container'
function HelpCenter() {
  const { user } = useUser()
  const { handleToggleChecklist, checklistOpened, isLoading } = useChecklist()

  // This is a workaround for onDrag event, because the onClick event is trigged when the user drag the button
  // So is needed to check if the user is dragging the button or not, by checking the mouseDown and mouseUp position
  // If the mouseDown and mouseUp position are the same, then the user is not dragging the button
  // Also, for touch devices, is needed to check the touchStart and touchEnd position, because mouseDown and mouseUp are not trigged on touch devices
  let mouseDownX = 0
  let mouseUpX = 0
  const handleMouseDown = (clientX: number) => (mouseDownX = clientX)
  const handleMouseUp = (clientX: number) => {
    mouseUpX = clientX
    const isButtonTapped = mouseDownX === mouseUpX
    if (isButtonTapped) handleToggleChecklist()
  }

  if (!user || !process.env.NEXT_PUBLIC_PRODUCT_FRUITS_WORKSPACE_ID) return null

  return (
    <>
      <Hidden id={hiddenContainerId} />
      <ConditionalComponent condition={!isLoading}>
        <Draggable axis="x">
          <ChecklistContainer id={checklistContainerId}>
            <ChecklistLaunch
              onMouseDown={(e) => handleMouseDown(e.clientX)}
              onTouchStart={(e) => handleMouseDown(e.changedTouches[0].clientX)}
              onTouchEnd={(e) => handleMouseUp(e.changedTouches[0].clientX)}
              onMouseUp={(e) => handleMouseUp(e.clientX)}
            >
              <Text>
                {checklistOpened ? iconLoader('close', 24) : 'Onboarding'}
              </Text>
            </ChecklistLaunch>
          </ChecklistContainer>
        </Draggable>
      </ConditionalComponent>
      <ProductFruits
        workspaceCode={process.env.NEXT_PUBLIC_PRODUCT_FRUITS_WORKSPACE_ID}
        language="en"
        user={{
          username: user.name,
          email: user.email,
        }}
        lifeCycle="neverUnmount"
      />
    </>
  )
}

type ChecklistData = {
  id: number
  name: string
  description: string
  state: string
  title: string
  items: {
    id: string
    description: string | undefined
    internalId: string | undefined
    state: string
    title: Record<string, string>
  }[]
}
const useChecklist = () => {
  const [
    checklistOpened,
    setChecklistOpened,
  ] = React.useState(false)
  const [
    isLoading,
    setIsLoading,
  ] = React.useState(true)

  // All `window.productFruits.api...` calls is from Product Fruits JS API, for more information see: https://help.productfruits.com/en/article/javascript-api-overview
  const checklists: ChecklistData[] =
    window.productFruits?.api?.checklists?.getChecklists()
  const currentChecklist = checklists?.find(
    (checklist: ChecklistData) =>
      String(checklist.id) ===
      process.env.NEXT_PUBLIC_PRODUCT_FRUITS_CHECKLIST_ID
  )
  const checklistData = {
    currentItem: currentChecklist?.items.find((item) => item.state === 'open'),
  }

  const openChecklist = () => {
    window.productFruits?.api?.checklists.injectToElement(
      process.env.NEXT_PUBLIC_PRODUCT_FRUITS_CHECKLIST_ID,
      document.body.querySelector(`#${checklistContainerId}`)
    )
    setChecklistOpened(true)
  }
  const closeChecklist = () => {
    window.productFruits?.api?.checklists.injectToElement(
      process.env.NEXT_PUBLIC_PRODUCT_FRUITS_CHECKLIST_ID,
      document.body.querySelector(`#${hiddenContainerId}`)
    )
    setChecklistOpened(false)
  }

  const handleToggleChecklist = () => {
    if (!checklistOpened) openChecklist()
    else closeChecklist()
    window.productFruits?.api?.checklists.listen(
      'item-launched',
      closeChecklist
    )
  }

  useEffect(() => {
    window.productFruitsReady = () => {
      setIsLoading(false)
    }
  }, [])

  return {
    checklistOpened,
    handleToggleChecklist,
    checklistData,
    isLoading,
  }
}

const useHelpCenter = () => {
  const [
    isOpened,
    setIsOpened,
  ] = React.useState(false)
  const close = () => {
    window.productFruits?.api?.button.close()
    setIsOpened(false)
  }
  const open = () => {
    // This code is a workaround to force append the Life Ring Button to the popover
    // Is is used because Products Fruits does not support Life Ring Button as embed component (on date of this comment, maybe in the future it will be supported)
    document
      .querySelector('#popover')
      ?.appendChild(
        document.querySelector('.productfruits--container') ||
          document.createElement('div')
      )
    window.productFruits?.api?.button.open()
    setIsOpened(true)
  }
  const asyncClose = async () => {
    close()
    // This code is a workaround to fix flickering when closing the popover
    // This occurs because how DOM not await the Life Ring Modal to be closed, sending the Life Ring Modal opened to the "body"
    // So is needed force some await, until the Life Ring Modal is closed
    // The "300" value is experimental number, testing different values, until achieve the best result
    await new Promise((resolve) => {
      setTimeout(() => {
        resolve(null)
      }, 300)
    })
    document
      .querySelector('body')
      ?.appendChild(
        document.querySelector('.productfruits--container') ||
          document.createElement('div')
      )
  }

  return {
    isOpened,
    close,
    open,
    asyncClose,
  }
}

export { HelpCenter, useHelpCenter }
