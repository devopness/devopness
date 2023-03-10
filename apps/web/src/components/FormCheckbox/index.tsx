import React, { forwardRef, useImperativeHandle, useState } from 'react'

import MaterialCheckbox from '../MaterialCheckbox'
import { FormCheckboxContainer, Paragraph } from './style'
import Link from 'src/components/Link'

export type ContentProps = {
  text: string
  link?: string
  isExternalUrl?: boolean
}
export type FormCheckboxProps = {
  content: ContentProps[]
  error?: string
}

export const FormCheckbox = forwardRef(
  ({ content, error = '' }: FormCheckboxProps, ref) => {
    const [checkboxState, setCheckboxState] = useState(false)

    useImperativeHandle(ref, () => ({
      checked: checkboxState,
    }))

    return (
      <FormCheckboxContainer>
        <div>
          <MaterialCheckbox
            onClick={() => {
              setCheckboxState(!checkboxState)
            }}
            isChecked={checkboxState}
            error={!!error}
            key="checkbox"
            id="checkbox"
            size="medium"
          />
          <Paragraph>
            {content.map(({ text, link, isExternalUrl }) => {
              if (link)
                return (
                  <Link
                    isExternalUrl={!!isExternalUrl}
                    to={link}
                    target="_blank"
                  >
                    {text}
                  </Link>
                )
              return text
            })}
          </Paragraph>
        </div>
        {!!error && <Paragraph>{error}</Paragraph>}
      </FormCheckboxContainer>
    )
  }
)
