import React, { Fragment, useEffect, useRef } from 'react'

import connectionStepImage from 'assets/images/create_setupstep2.png'

import { Img, ContentImage, ContentFlex, CopyClipboard, Loader } from './styled'
import {
  Text,
  Illustration,
  Label,
  TextArea,
  Input,
} from 'src/components/Forms'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'

interface ConnectionStepProps {
  useFormContext: any
  connectCommand: string | null
  ip_address: string
}

function ConnectionStep(props: ConnectionStepProps) {
  const { notifySuccess, notifyError } = useNotifications()

  const ipRef = useRef<HTMLInputElement>(null)
  const commandRef = useRef()

  const { register, setValue } = props.useFormContext()

  const copyToClipboard = async (text: string | null | undefined) => {
    /* Copy the text inside nodes range */
    if (text) {
      await navigator.clipboard
        .writeText(text)
        .then(() => notifySuccess('Copied to clipboard!'))
        .catch((error) => {
          notifyError(`Oops, unable to copy: ${JSON.stringify(error)}`)
        })
    }
  }

  useEffect(() => {
    if (props.connectCommand) {
      setValue('connect_command', props.connectCommand)
    }
  }, [
    props.connectCommand,
  ])

  return (
    <>
      <Text
        title="To start you must run the command to generate root access to the server for Devopness"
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
        <Label value="Server IP" />
        <CopyClipboard
          onClick={() => {
            copyToClipboard(props.ip_address)
            Analytics.trackActionEvent(
              'Server Setup Connection Server IP Clipboard Button Clicked',
              {}
            )
          }}
        >
          Copy to clipboard
        </CopyClipboard>
      </ContentFlex>
      <Input
        ref={ipRef}
        type="text"
        id="ip_address"
        key="ip_address"
        name="ip_address"
        defaultValue={props.ip_address}
        readOnly
      />
      {props.connectCommand !== null ? (
        <Fragment>
          <ContentFlex>
            <Label value="Command to connect" />
            <CopyClipboard
              onClick={() => {
                copyToClipboard(props.connectCommand)
                Analytics.trackActionEvent(
                  'Server Setup Connection Command Clipboard Button Clicked',
                  {}
                )
              }}
            >
              Copy to clipboard
            </CopyClipboard>
          </ContentFlex>
          <TextArea
            type="text"
            ref={commandRef}
            id="connect_command"
            key="connect_command"
            name="connect_command"
            readOnly
            inputref={register()}
          />
        </Fragment>
      ) : (
        <Loader
          variant="circle"
          text="Loading..."
        />
      )}
    </>
  )
}

export default ConnectionStep
