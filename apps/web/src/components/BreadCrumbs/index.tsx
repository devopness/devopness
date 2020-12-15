import React from 'react'

import Crumb from './Crumb'
import CrumbImage, { ImageThemes } from './CrumbImage'

import { DropdownOption } from '../Dropdown'

import { Container } from './styled'

interface CrumbAvatar {
  /**
   * icon name
   */
  name?: string;
  /**
   * Style background color
   */
  bgColor?: string;
}

export interface Crumb {
  /**
   * Standard description
   */
  label: string;
  /**
   * Crumb on click
   */
  onClick: Function;
  /**
   * Crumb icon
   */
  icon?: CrumbAvatar;
  /**
   * Crumb badge avatar with first letter of the crumb
   */
  badge?: CrumbAvatar;
  /**
   * Listing of alternate paths
   */
  list: DropdownOption[];
}

export interface BreadCrumbProps {
  /**
   * Listing of bread crumbs
   */
  navigateCrumbs: Crumb[];
  /**
   * Primary color:
   * changes the color of the edges
   */
  primaryColor?: string;
  /**
   * Secondary color:
   * changes the background-color
   */
  secondaryColor?: string;
  /**
   * Enable/Disable animation hide and resize of image
   */
  animationHideAndResizeImage: boolean;
  /**
   * Default themes.
   * options: 'purple'; 'dark';
   */
  theme: ImageThemes;
  /**
   * Call method by clicking on the image crumb
   */
  imageOnClick(): void;
}

const BreadCrumbs = ({
  navigateCrumbs,
  primaryColor,
  secondaryColor,
  animationHideAndResizeImage,
  theme,
  imageOnClick
}: BreadCrumbProps) => (
    <Container
      id="container-breadcrumb"
      className="container-breadcrumb"
      primaryColor={primaryColor}
      secondaryColor={secondaryColor}
    >
      <CrumbImage
        key='crumbDefault'
        primaryColor={primaryColor}
        imageOnClick={imageOnClick}
        animationHideAndResizeImage={animationHideAndResizeImage}
        theme={theme}
      />
      {
        navigateCrumbs.map((crumb, index) => (
          <Crumb
            key={`crumb${(index + 1)}`}
            primaryColor={primaryColor}
            index={(index + 1)}
            total={(navigateCrumbs.length + 1)}
            crumbValue={crumb}
          />
        ))
      }
    </Container>
  )

export default BreadCrumbs
