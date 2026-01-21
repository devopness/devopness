'use client'

import type { getColor } from '@devopness/ui-react'
import { createGlobalStyle } from 'styled-components'

interface ClerkOverrideProps {
  $getColor: typeof getColor
}

const ClerkOverrides = createGlobalStyle<ClerkOverrideProps>`
  /* === Form Container (card) ===  */
  // Overrides Clerk card background to match our design system
  .card, .cardBox {
    background-color: ${({ $getColor }) => $getColor('white')};
    box-shadow: none;
  }

  /* === Sign Up Page === */
  // Removes vertical spacing between sections on the sign-up page
  .cl-signUp-root .cl-main {
    gap: 0;
  }

  /* === Checkbox === */
  // Applies custom styling to checkbox of Terms of Service and Privacy Policy to match our design system
  .cl-formFieldCheckboxLabel a {
    color: ${({ $getColor }) => $getColor('purple.800')};
  }

  .cl-formFieldCheckboxLabel a:hover {
    color: ${({ $getColor }) => $getColor('black')};
  }

  /* === Footer === */
  // Makes the footer background match the rest of the form

  .footer {
    background: ${({ $getColor }) => $getColor('white')};
    padding-top: 0;
  }

 // Removes the border from the 'Secured by Clerk' section
  .footer div[class*="cl-internal"] {
    border: none;
   }


  /* === Input Field === */
  // Applies custom styling to input fields to match Devopness design system
  .formFieldInput {
    width: 100%;
    height: 34px;
    font-size: 13px;
    border-radius: 30px;
    padding: 12px 15px;
    border: 1px solid ${({ $getColor }) => $getColor('slate.300')} !important;
    background: ${({ $getColor }) => $getColor('gray.200')};
    color: ${({ $getColor }) => $getColor('blue.950')};
    box-shadow: none !important;
  }

  // Input focus state uses our primary purple and disables default outline and box-shadow
  .formFieldInput:focus {
    border-color: ${({ $getColor }) => $getColor('purple.800')} !important;
    box-shadow: none !important;
    outline: none !important;
  }

  // Hover state also reflects our primary purple color
  .formFieldInput:hover {
    border-color: ${({ $getColor }) => $getColor('purple.800')} !important;
  }

  // Change input placeholder default style to match our design system
  .formFieldInput::placeholder {
    color: ${({ $getColor }) => $getColor('slate.400')};
    font-style: normal;
  }

  // Error input styles with custom red background and border as used in our design system
  .formFieldInputError {
    border-color: ${({ $getColor }) => $getColor('red.500')};
    background: ${({ $getColor }) => $getColor('red.150')};
    color: ${({ $getColor }) => $getColor('red.500')};
  }

  /* === Labels (e.g. Email address, Password) === */
  // Label styling for clarity and consistency with our font system
  .formFieldLabel {
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 6px;
    color: ${({ $getColor }) => $getColor('black')};
  }

  /* === Primary Buttons (e.g. Continue) === */
  // Styles the main submit buttons and the button in the alternative methods block to match our design system
  .formButtonPrimary, .alternativeMethodsBlockButton:nth-child(1) {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${({ $getColor }) => $getColor('purple.800')};
    color: ${({ $getColor }) => $getColor('white')};
    font-size: 13px;
    text-transform: uppercase;
    border: none;
    border-radius: 25px;
    padding: 5px 15px;
    cursor: pointer;
    transition: filter 0.3s;
    box-shadow: none !important;
  }

  // Hover state lightens the buttons color slightly to match our design system
  .formButtonPrimary:hover, .alternativeMethodsBlockButton:nth-child(1):hover {
    background-color: color-mix(in srgb, ${({ $getColor }) => $getColor('purple.800')}, ${({ $getColor }) => $getColor('white')} 15%);
    filter: none;
  }

  // Removes default outline on focus since we don't use it on our design system
  .formButtonPrimary:focus {
    outline: none;
    box-shadow: none;
  }

  // Changes default disabled button style to match our design system
  .formButtonPrimary:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* === Social OAuth Buttons (e.g., Google, GitHub...) === */
  // Rounds corners and adjusts padding to match our design system
  .socialButtons {
    border: none;
    border-radius: 25px;
    padding: 5px 15px;
  }

  /* === Navigation Links (e.g., Sign in / Sign up) === */
  // Styles footer navigation links to match our design system
  .footerPagesLink {
    color: ${({ $getColor }) => $getColor('purple.800')};
    text-decoration: underline;
    font-weight: 500;
  }

  .footerPagesLink:hover {
    color: ${({ $getColor }) => $getColor('black')};
  }

  // Styles actions inside form fields (e.g., "Sign up")
  .formFieldAction {
    color: ${({ $getColor }) => $getColor('purple.800')};
    text-decoration: underline;
    font-weight: 500;
  }

  .formFieldAction:hover {
    color: ${({ $getColor }) => $getColor('black')};
  }

  /* === Back Links (e.g., Back) === */
  // Styles back links to match our design system
  .cl-signIn-alternativeMethods .cl-backRow p.cl-backLink {
    color: ${({ $getColor }) => $getColor('purple.800')};
    text-decoration: underline;
    font-weight: 500;
  }

  .cl-signIn-alternativeMethods p.cl-backLink:hover {
    color: ${({ $getColor }) => $getColor('black')};
  }

  .cl-signIn-forgotPasswordMethods .cl-backRow p.cl-backLink {
    color: ${({ $getColor }) => $getColor('purple.800')};
    text-decoration: underline;
    font-weight: 500;
  }

  /* === Show/Hide Password Button (e.g., eyeIcon) === */
  //  Makes the password toggle button match design system and removes background
  .formFieldInputShowPasswordButton {
    color: ${({ $getColor }) => $getColor('slate.600')};
    background: transparent;
  }

  .formFieldInputShowPasswordButton:hover {
    background: transparent;
  }
`
export { ClerkOverrides }
