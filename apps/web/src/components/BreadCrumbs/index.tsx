import React from 'react'

import Crumb from './Crumb'
import CrumbImage, { ImageThemes } from './CrumbImage'

import { DropdownOption } from '../Dropdown'

import { Container } from './styled'

interface CrumbAvatar {
  /**
   * icon name
   */
  name?: string
  /**
   * Style background color
   */
  bgColor?: string
}

export interface CrumbProps {
  /**
   * Standard description
   */
  label: string
  /**
   * Crumb on click
   */
  onClick: Function
  /**
   * Crumb icon
   */
  icon?: CrumbAvatar
  /**
   * Crumb badge avatar with first letter of the crumb
   */
  badge?: CrumbAvatar
  /**
   * Listing of alternate paths
   */
  list: DropdownOption[]
}

export interface BreadCrumbProps {
  /**
   * Listing of bread crumbs
   */
  navigateCrumbs: CrumbProps[]
  /**
   * Primary color:
   * changes the color of the edges
   */
  borderColor: string
  /**
   * Secondary color:
   * changes the background-color
   */
  backgroundColor: string
  /**
   * Enable/Disable animation hide and resize of image
   */
  animationHideAndResizeImage: boolean
  /**
   * Default themes.
   * options: 'purple'; 'dark';
   */
  theme: ImageThemes
  /**
   * Call method by clicking on the image crumb
   */
  imageOnClick(): void
}

const handleCrumbList = (navigateCrumbs: CrumbProps[], borderColor: string) => {
  return navigateCrumbs.map((crumb, index) => (
    <Crumb
      key={`crumb${index + 1}`}
      backgroundColorToArrow={borderColor}
      index={index + 1}
      total={navigateCrumbs.length + 1}
      crumbValue={crumb}
    />
  ))
}

const BreadCrumbs = ({
  navigateCrumbs,
  borderColor,
  backgroundColor,
  animationHideAndResizeImage,
  theme,
  imageOnClick,
}: BreadCrumbProps) => {
  return (
    <Container
      id="container-breadcrumb"
      className="container-breadcrumb"
      borderColor={borderColor}
      backgroundColor={backgroundColor}
    >
      <CrumbImage
        key="crumbDefault"
        borderColor={borderColor}
        imageOnClick={imageOnClick}
        animationHideAndResizeImage={animationHideAndResizeImage}
        theme={theme}
      />
      {handleCrumbList(navigateCrumbs, borderColor)}
    </Container>
  )
}

export default BreadCrumbs
