import React from 'react'
import { LazyLog } from 'react-lazylog'

import { getColor } from '../../../../app/helpers/theme'

interface Props {
  text: string;
}

const Logger: React.FC<Props> = ({ text }) => {
  // When LazyLog receives an empty string, it will cause an exception.
  // So we need to ensure to never print empty log on it.
  if (!text) {
    text = 'Empty output...'
  }

  return (
    <div style={{ height: 351, width: '100%' }}>
      <LazyLog
        style={{
          backgroundColor: getColor('gray40'),
          borderRadius: '0px 0px 18px 18px',
        }}
        text={text}
      />
    </div>
  )
}

export default Logger
