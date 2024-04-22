import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import CopyToClipboard from '.'
import Container from 'src/components/Forms/Container'

type Story = StoryObj<React.ComponentPropsWithoutRef<typeof CopyToClipboard>>

const Default: Story = {
  render: () => (
    <Container>
      <CopyToClipboard id="item1">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book.
      </CopyToClipboard>
      <br />
      <CopyToClipboard id="item2">
        It has survived not only five centuries, but also the leap into
        electronic typesetting, remaining essentially unchanged. It was
        popularised in the 1960s with the release of Letraset sheets containing
        Lorem Ipsum passages, and more recently with desktop publishing software
        like Aldus PageMaker including versions of Lorem Ipsum.
      </CopyToClipboard>
    </Container>
  ),
}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'CopyToClipboard',
  component: CopyToClipboard,
} as Meta<typeof CopyToClipboard>
