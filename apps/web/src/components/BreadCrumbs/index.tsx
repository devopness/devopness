import React, { memo } from 'react'

import Crumb from './Crumb'
import { DropdownOption } from '../Dropdown'

import { Container } from './styled'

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
   * Listing of alternate paths
   */
  list: DropdownOption[];
}

export interface BreadCrumbProps {
  /**
   * Listing of bread crumbs
   */
  crumbs: Crumb[];
  /**
   * Primary color
   * - changes the color of the edges
   */
  primaryColor?: string;
  /**
   * Secondary color
   * - changes the background-color
   */
  secondaryColor?: string;
}

const BreadCrumbs = ({ crumbs, primaryColor, secondaryColor }: BreadCrumbProps) => {
  return (
    <Container
      id="container-breadcrumb"
      className="container-breadcrumb"
      primaryColor={primaryColor}
      secondaryColor={secondaryColor}
    >
      {
        crumbs.map((crumb, index) => (
          <Crumb
            primaryColor={primaryColor}
            index={index}
            total={crumbs.length}
            crumbValue={crumb}
            key={`crumb${index}`}
          />
        ))
      }
    </Container>
  )
}

export default memo(BreadCrumbs)
