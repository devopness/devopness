/* eslint-disable import/no-default-export */
import React, { useEffect } from 'react'

import type { PopoverOrigin } from '@material-ui/core'
import { Box, Button, Grid } from '@material-ui/core'
import type { Meta } from '@storybook/react'

import { Popover } from '.'

// eslint-disable-next-line import/exports-last
export default {
  title: 'Popover',
  component: Popover,
} as Meta

function Default(args: any) {
  const boxRef = React.useRef<HTMLDivElement>(null)
  const [
    transformOrigin,
    setTransformOrigin,
  ] = React.useState<PopoverOrigin>({
    horizontal: 'right',
    vertical: 'top',
  })
  const [
    anchorOrigin,
    setAnchorOrigin,
  ] = React.useState<PopoverOrigin>({
    horizontal: 'left',
    vertical: 'bottom',
  })
  const [
    anchorEl,
    setAnchorEl,
  ] = React.useState<HTMLButtonElement | null>(null)

  const handleClick = (
      newAnchorOrigin: PopoverOrigin,
      newTransformOrigin: PopoverOrigin
    ) =>
    (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget)
      setAnchorOrigin({
        ...newAnchorOrigin,
      })
      setTransformOrigin({
        ...newTransformOrigin,
      })
    }
  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  useEffect(() => {
    boxRef.current?.scrollIntoView({
      behavior: 'auto',
      block: 'center',
      inline: 'center',
    })
  }, [])

  return (
    <Box
      sx={{
        width: 1000,
        paddingY: 200,
        paddingX: 200,
      }}
    >
      <>
        <Popover
          id={id}
          anchorEl={anchorEl}
          onClose={handleClose}
          open={open}
          anchorOrigin={anchorOrigin}
          transformOrigin={transformOrigin}
          title={args.title}
        >
          <iframe src={args.link} />
        </Popover>
      </>
      <div ref={boxRef}>
        <Grid
          container
          justifyContent="center"
        >
          <Grid item>
            <Button
              onClick={handleClick(
                {
                  vertical: 'bottom',
                  horizontal: 'left',
                },
                {
                  vertical: 'top',
                  horizontal: 'left',
                }
              )}
            >
              top-left
            </Button>
            <Button
              onClick={handleClick(
                {
                  vertical: 'bottom',
                  horizontal: 'center',
                },
                {
                  vertical: 'top',
                  horizontal: 'center',
                }
              )}
            >
              top-center
            </Button>
            <Button
              onClick={handleClick(
                {
                  vertical: 'bottom',
                  horizontal: 'right',
                },
                {
                  vertical: 'top',
                  horizontal: 'right',
                }
              )}
            >
              top-right
            </Button>
          </Grid>
        </Grid>
        <Grid
          container
          justifyContent="center"
        >
          <Grid item>
            <Button
              onClick={handleClick(
                {
                  vertical: 'top',
                  horizontal: 'left',
                },
                {
                  vertical: 'bottom',
                  horizontal: 'left',
                }
              )}
            >
              bottom-left
            </Button>
            <Button
              onClick={handleClick(
                {
                  vertical: 'top',
                  horizontal: 'center',
                },
                {
                  vertical: 'bottom',
                  horizontal: 'center',
                }
              )}
            >
              bottom-center
            </Button>
            <Button
              onClick={handleClick(
                {
                  vertical: 'top',
                  horizontal: 'right',
                },
                {
                  vertical: 'bottom',
                  horizontal: 'right',
                }
              )}
            >
              bottom-right
            </Button>
          </Grid>
        </Grid>
      </div>
    </Box>
  )
}

Default.args = {
  link: process.env.DEVOPNESS_URL_SITE,
  title: 'Help Documentation',
}

export { Default }
