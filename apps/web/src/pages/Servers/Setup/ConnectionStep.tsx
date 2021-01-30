import React, { useEffect } from 'react'

import connectionStepImage from 'assets/images/create_setupstep2.png'

import { useNotifications } from '../../../hooks/notification'

import {
  Text,
  Illustration,
  Label,
  TextArea,
  Input
} from '../../../components/Forms'

import {
  Img,
  ContentImage,
  ContentFlex,
  CopyClipboard,
  Loader
} from './styled'

interface ConnectionStepProps {
  useFormContext: any;
  connectCommand: string | null;
  ip_address?: string;
}

const ConnectionStep = (props: ConnectionStepProps) => {
  const { notifySuccess, notifyError } = useNotifications()

  const { register, setValue } = props.useFormContext()

  const copyToClipboard = (elementId: string) => {
    // Identifies element
    const element = document.querySelector(`#${elementId}`)

    if (window.getSelection && element) {
      // Identifies element
      const range = document.createRange()
      // Record the range
      range.selectNode(element)
      const selection = window.getSelection()
      if (selection) {
        // Removes all ranges already created
        selection.removeAllRanges()
        // adds the current range to the window object
        selection.addRange(range)
      }
    }

    try {
      /* Copy the text inside nodes range */
      document.execCommand('copy') && notifySuccess('Copied to clipboard!')
    } catch (error) {
      notifyError(`Oops, unable to copy: ${JSON.stringify(error)}`)
    }
  }

  useEffect(() => {
    if (props.connectCommand) {
      setValue('connect_command', props.connectCommand)
    }
  }, [props.connectCommand])

  return (
    <>
      <Text
        title='To start you must run the command to generate root access to the server for Devopness'
        subTitle={`
          You must be an administrative user to allow an authorized user like Devopness
          to run programs as root without needing to know the root password.
        `}
      />
      <Illustration>
        <ContentImage>
          <Img src={connectionStepImage} />
        </ContentImage>
      </Illustration>
      <ContentFlex>
        <Label value='Server IP' />
        <CopyClipboard onClick={() => copyToClipboard('ip_address')}>
          Copy to clipboard
        </CopyClipboard>
      </ContentFlex>
      <Input
        type='text'
        id='ip_address'
        key='ip_address'
        name='ip_address'
        defaultValue={props?.ip_address}
        disabled
      />
      {
        props.connectCommand !== null
          ? <React.Fragment>
            <ContentFlex>
              <Label value='Command to connect' />
              <CopyClipboard onClick={() => copyToClipboard('connect_command')}>
                Copy to clipboard
              </CopyClipboard>
            </ContentFlex>
            <TextArea
              id='connect_command'
              key='connect_command'
              type='text'
              name='connect_command'
              readOnly
              disabled

              className={''}
              variant='outlined'
              error={null}
              inputref={register()}
            />
          </React.Fragment>
          : <Loader variant='circle' text='Loading...' />
      }
    </>
  )
}

export default ConnectionStep
