import { Illustration, Text } from '@components/Forms'
import welcomeImage from 'src/assets/images/create_projectstep1.png'
import { Img } from 'src/components/Projects/ImageStyled'

function WelcomeProjectStep() {
  return (
    <>
      <Text
        title="Devopness seeks to reduce all of its routine work"
        subTitle={`
        We assist in the configuration of servers for your applications,
        support in the organization of environments, implementation with
        Zero Downtime and other actions that are part of the life cycle of your application.
      `}
      />
      <Illustration>
        <Img src={welcomeImage} />
      </Illustration>
    </>
  )
}

export default WelcomeProjectStep
