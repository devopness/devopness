import React from 'react'

export interface NotFoundProps {
  subject: string;
}

function NotFound({ subject }: NotFoundProps) {
  return (
    <div>
      <p>Sorry, {subject ? `no ${subject}` : 'nothing'} here</p>
    </div>
  )
}

export default NotFound
