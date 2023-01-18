import React from 'react'
import PropTypes from 'prop-types'

import { Container, Selector, Option, LabelContainer, Options } from './styled'

import Check from 'app/components/core/icons/Check'

const MultiSelect = ({
  label,
  onChange,
  value,
}) => {
  const toggleCheck = (index) => {
    const newOptions = (value.map((option, i) =>
      i === index ? { ...value[i], value: !value[i].value } : value[i],
    ))

    onChange(newOptions)
  }

  return (
    <Container>
      <LabelContainer>
        <label>{label}</label>
      </LabelContainer>
      <Options>

        {
          value.map((option, index) => {
            return (
              <Option>
                <Selector
                  checked={option.value}
                  onClick={() => toggleCheck(index)}
                >
                  <Check />
                </Selector>
                <label>{option.label}</label>
              </Option>
            )
          })
        }
      </Options>
    </Container>
  )
}

MultiSelect.propTypes = {
  value: PropTypes.array,
  label: PropTypes.string,
  onChange: PropTypes.func,
}

export default MultiSelect
