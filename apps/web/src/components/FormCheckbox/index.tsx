import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react'

import MaterialCheckbox from '../MaterialCheckbox'
import { FormCheckboxContainer, Paragraph, ErrorMsg } from './style'
import NavigationLink from 'src/components/NavigationLink'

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
    const [
      checkboxState,
      setCheckboxState,
    ] = useState(false)
    const handleCheckboxError = useMemo(() => {
      if (checkboxState && error) return false
      else if (!checkboxState && error) return true
      return false
    }, [
      checkboxState,
      error,
    ])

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
            error={handleCheckboxError}
            size="medium"
            data-testid="formcheckbox-checkbox"
          />
          <Paragraph data-testid="formcheckbox-content">
            {content.map(({ text, link, isExternalUrl }, i) => {
              if (link)
                return (
                  <NavigationLink
                    isExternalUrl={!!isExternalUrl}
                    to={link}
                    target="_blank"
                    key={`text_${i}`}
                  >
                    {text}
                  </NavigationLink>
                )
              return <p key={`text_${i}`}>{text}</p>
            })}
          </Paragraph>
        </div>
        {handleCheckboxError && <ErrorMsg>{error}</ErrorMsg>}
      </FormCheckboxContainer>
    )
  }
)
