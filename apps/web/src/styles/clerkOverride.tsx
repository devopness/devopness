import type { getColor } from '@devopness/ui-react'
import { getFont } from 'src/helpers/theme'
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

  /* === Authentication layout === */
  .cl-signIn-root, .cl-signUp-root {
    width: 100%;
  }

  .cl-signIn-root .cardBox, .cl-signUp-root .cardBox {
    width: 100%;
    border: 0;
    box-sizing: border-box;
  }

  .cl-signIn-root .card, .cl-signUp-root .card {
    /* Clerk's card normally overlaps its border. The borderless layout clips that overhang. */
    margin-inline: 0;
    padding: 0 4px;
    border: 0;
    box-sizing: border-box;
    width: 100%;
    gap: 24px;
    border-radius: 0;
  }

  .cl-signIn-root .cl-main, .cl-signUp-root .cl-main {
    gap: 0;
  }

  .cl-signIn-root .cl-headerTitle, .cl-signUp-root .cl-headerTitle {
    font-size: 28px;
    font-weight: 700;
    line-height: 36px;
    text-align: left;
  }

  .cl-signIn-root .cl-headerSubtitle, .cl-signUp-root .cl-headerSubtitle {
    margin-top: 8px;
    font-size: 16px;
    line-height: 24px;
    text-align: left;
  }

  .cl-socialButtons {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .cl-socialButtonsBlockButton {
    height: 48px;
    min-height: 48px;
    width: 100%;
    order: 2;
  }

  .cl-socialButtonsBlockButton__github {
    order: 0;
  }

  .cl-socialButtonsBlockButton__google {
    order: 1;
  }

  .cl-dividerRow {
    margin-block: 16px;
  }

  .cl-formFieldRow {
    gap: 8px;
  }

  .cl-formFieldHintText, .cl-formFieldErrorText {
    margin-top: 4px;
    line-height: 16px;
  }

  .cl-signUp-root :has(> .cl-formFieldCheckboxInput):has(> .cl-formFieldCheckboxLabel) {
    align-items: center;
  }

  .cl-signUp-root .cl-formFieldCheckboxInput {
    margin: 0;
    box-sizing: border-box;
    width: 24px;
    height: 24px;
    flex-shrink: 0;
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
    border: 1px solid ${({ $getColor }) => $getColor('slate.450')} !important;
    background: ${({ $getColor }) => $getColor('white')};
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
    color: ${({ $getColor }) => $getColor('slate.600')};
    font-style: normal;
    opacity: 1;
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
    margin-bottom: 0;
    color: ${({ $getColor }) => $getColor('black')};
  }

  /* === Primary Buttons (e.g. Continue) === */
  // Styles the main submit buttons and the button in the alternative methods block to match our design system
  .formButtonPrimary, .alternativeMethodsBlockButton:nth-child(1) {
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${({ $getColor }) => $getColor('purple.800')};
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

  .formButtonPrimary:focus-visible, .socialButtons:focus-visible {
    outline: 2px solid ${({ $getColor }) => $getColor('purple.800')};
    outline-offset: 2px;
  }

  .formButtonPrimary .cl-buttonArrowIcon {
    display: none;
  }

  .cl-signIn-root .formFieldInput, .cl-signUp-root .formFieldInput,
  .cl-signIn-root .formButtonPrimary, .cl-signUp-root .formButtonPrimary {
    height: 40px;
    min-height: 40px;
    box-sizing: border-box;
  }

  .cl-signIn-root .cl-logoBox, .cl-signUp-root .cl-logoBox {
    height: auto;
    padding-block: 4px;
    align-items: center;
  }

  .cl-signIn-root .cl-logoImage, .cl-signUp-root .cl-logoImage {
    display: block;
    width: 169px;
    max-width: 100%;
    height: auto;
    object-fit: contain;
  }

  .auth-switch {
    display: none;
  }

  @media (width < 768px) {
    :is(.cl-signIn-start, .cl-signUp-start).card {
      gap: 16px;
    }

    :is(.cl-signIn-start, .cl-signUp-start) .cl-logoBox {
      width: 45%;
      height: 40px;
      box-sizing: border-box;
      justify-content: flex-start;
    }

    :is(.cl-signIn-start, .cl-signUp-start) .cl-logoImage {
      width: 144px;
    }

    /* Keep the link outside the clipped Clerk footer and before the form in tab order. */
    .auth-switch:has(~ * :is(.cl-signIn-start, .cl-signUp-start)) {
      display: inline-flex;
      align-items: center;
      position: absolute;
      top: 0;
      right: 4px;
      z-index: 2;
      min-height: 40px;
      padding-inline: 12px;
      border-radius: 10px;
      background-color: ${({ $getColor }) => $getColor('purple.100')};
      font-family: ${getFont('roboto')}, Montserrat, sans-serif;
      font-size: 13px;
      font-weight: 500;
      line-height: 20px;
      color: ${({ $getColor }) => $getColor('blue.800')};
      text-decoration: none;
    }

    .auth-switch:hover {
      background-color: ${({ $getColor }) => $getColor('purple.300')};
    }

    .auth-switch:focus-visible {
      outline: 2px solid ${({ $getColor }) => $getColor('purple.800')};
      outline-offset: 2px;
    }

    :is(.cl-signIn-start, .cl-signUp-start) .cl-footerAction {
      display: none;
    }

    :is(.cl-signIn-start, .cl-signUp-start) .cl-dividerRow {
      margin-block: 8px;
    }

    :is(.cl-signIn-start, .cl-signUp-start) .cl-form,
    :is(.cl-signIn-start, .cl-signUp-start) .cl-form :has(> .cl-formFieldRow) {
      gap: 16px;
    }

    :is(.cl-signIn-start, .cl-signUp-start) .cl-formField > :has(> .cl-formFieldLabelRow) {
      gap: 4px;
    }

    :is(.cl-signIn-start, .cl-signUp-start) :is(.formFieldInput, .formButtonPrimary) {
      height: 48px;
      min-height: 48px;
    }
  }

  @media (width < 390px) and (height < 720px),
         (390px <= width < 600px) and (height < 680px),
         (width < 600px) and (orientation: landscape) and (height < 480px) {
    :is(.cl-signIn-start, .cl-signUp-start) .cl-headerSubtitle {
      display: none;
    }
  }

  @media (min-width: 1024px) {
    .cl-signIn-root .cl-logoBox, .cl-signUp-root .cl-logoBox {
      display: none;
    }
  }

  // Changes default disabled button style to match our design system
  .formButtonPrimary:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* === Social OAuth Buttons (e.g., Google, GitHub...) === */
  // Rounds corners and adjusts padding to match our design system
  .socialButtons {
    border: 1px solid ${({ $getColor }) => $getColor('slate.450')};
    border-radius: 25px;
    padding: 0 16px;
    background: ${({ $getColor }) => $getColor('white')};
    box-shadow: none;
  }

  .cl-signIn-root .cl-formButtonPrimary.formButtonPrimary::after,
  .cl-signUp-root .cl-formButtonPrimary.formButtonPrimary::after {
    background: none;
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
