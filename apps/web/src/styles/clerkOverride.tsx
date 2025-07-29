// ClerkOverrides.tsx
import { createGlobalStyle } from 'styled-components'
import { getColor } from '@devopness/ui-react'

const ClerkOverrides = createGlobalStyle`
  /* === Form Container (card) === */
  .card, .cardBox {
    background-color: ${getColor('white')};
    box-shadow: none !important;
  }
  
  /* === Footer === */
  .footer {
    background: ${getColor('white')} !important;
  }

  .footer  div:nth-child(2) {
    display: none !important;
  }

  .cl-signIn-password div.cl-footer {
    display: none !important;
  }

 .cl-signIn-alternativeMethods div.cl-footer {
    display: none !important;
  }

  .cl-signIn-forgotPasswordMethods div.cl-footer {
    display: none !important;
  }

  /* === Input Field === */
  .formFieldInput {
    width: 100%;
    height: 34px;
    font-size: 13px;
    border-radius: 30px;
    padding: 12px 15px;
    border: 1px solid ${getColor('slate.300')}  !important;
    background: ${getColor('gray.200')};
    color: ${getColor('blue.950')};
    box-shadow: none !important;
  }

  .formFieldInput:focus {
    border-color: ${getColor('purple.800')} !important;
    box-shadow: none !important;
    outline: none !important; 
  }

  .formFieldInput:hover {
    border-color: ${getColor('purple.800')} !important;
  }

  .formFieldInput::placeholder {
    color: ${getColor('slate.400')};
    font-style: normal;
  }

  .formFieldInputError {
    border-color: ${getColor('red.500')};
    background: ${getColor('red.150')};
    color: ${getColor('red.500')};
  }

  /* === Labels === */
  .formFieldLabel {
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 6px;
    color: ${getColor('black')};
  }

  /* === Button === */
  .formButtonPrimary, .alternativeMethodsBlockButton:nth-child(1) {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${getColor('purple.800')};
    color: ${getColor('white')};
    font-size: 13px;
    text-transform: uppercase;
    border: none;
    border-radius: 25px;
    padding: 5px 15px;
    cursor: pointer;
    transition: filter 0.3s;
    box-shadow: none !important;
  }

  .formButtonPrimary:hover, .alternativeMethodsBlockButton:nth-child(1):hover {
    background-color: color-mix(in srgb, ${getColor('purple.800')}, ${getColor('white')} 15%);
    filter: none;
  }

  .formButtonPrimary:focus {
    outline: none;
    box-shadow: none;
  }

  .formButtonPrimary:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

   /* === Social OAuth Buttons === */
  .socialButtons {
    border: none;
    border-radius: 25px;
    padding: 5px 15px;
  }

    /* === Links (e.g., Sign in / Sign up navigation) === */
  .footerPagesLink {
    color: ${getColor('purple.800')};
    text-decoration: underline;
    font-weight: 500;
  }

  .footerPagesLink:hover {
    color: ${getColor('black')};
  }

  .formFieldAction {
    color: ${getColor('purple.800')};
    text-decoration: underline;
    font-weight: 500;
  }

  .formFieldAction:hover {
    color: ${getColor('black')};
  }

  .cl-signIn-alternativeMethods .cl-backRow p.cl-backLink{
    color: ${getColor('purple.800')};
    text-decoration: underline;
    font-weight: 500;
  }

  .cl-signIn-alternativeMethods p.cl-backLink:hover {
    color: ${getColor('black')};
  }

  .cl-signIn-forgotPasswordMethods .cl-backRow p.cl-backLink{
    color: ${getColor('purple.800')};
    text-decoration: underline;
    font-weight: 500;
  }

  .cl-signIn-alternativeMethods p.cl-backLink:hover {
    color: ${getColor('black')};
  }

  /* === Icon buttons inside inputs (e.g., show/hide password) === */
  .formFieldInputShowPasswordButton {
    color: ${getColor('slate.600')};
    background: transparent;
  }

  .formFieldInputShowPasswordButton:hover {
    background: transparent;
  }
`
export { ClerkOverrides }
