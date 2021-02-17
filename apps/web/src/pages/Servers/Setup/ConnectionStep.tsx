import React, { useEffect, useRef } from 'react'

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

  const ipRef = useRef()
  const commandRef = useRef()

  const { register, setValue } = props.useFormContext()

  const copyToClipboard = async (text: string | null | undefined) => {
    /* Copy the text inside nodes range */
    if (text) {
      await navigator.clipboard.writeText(text).then(
        () => notifySuccess('Copied to clipboard!')
      ).catch((error) => {
        notifyError(`Oops, unable to copy: ${JSON.stringify(error)}`)
      })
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
        <CopyClipboard onClick={() => copyToClipboard(props.ip_address)}>
          Copy to clipboard
        </CopyClipboard>
      </ContentFlex>
      <Input
        ref={ipRef}
        type='text'
        id='ip_address'
        key='ip_address'
        name='ip_address'
        defaultValue={props?.ip_address}
        readOnly
      />
      {
        props.connectCommand !== null
          ? <React.Fragment>
            <ContentFlex>
              <Label value='Command to connect' />
              <CopyClipboard onClick={() => copyToClipboard(props.connectCommand)}>
                Copy to clipboard
              </CopyClipboard>
            </ContentFlex>
            <TextArea
              ref={commandRef}
              id='connect_command'
              key='connect_command'
              type='text'
              name='connect_command'
              readOnly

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
