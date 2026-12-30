import { useId, useState } from 'react'

import { getColor, getFont } from '@devopness/ui-react'
import boyOnClouds from 'src/assets/images/boy-on-clouds.svg'
import desk from 'src/assets/images/sign-up-desk.svg'
import styled, { keyframes } from 'styled-components'

import {
  AccountIcon,
  AppIcon,
  CloudIcon,
  GitHubIcon,
  PublishIcon,
  ServerIcon,
} from './DeployStepIcons'

const steps = [
  {
    label: 'Account',
    title: 'Create your account',
    description: "Your Devopness account. You're creating it now.",
    icon: AccountIcon,
    color: getColor('purple.800'),
    position: ['7%', '48%'],
    start: 0,
  },
  {
    label: 'GitHub',
    title: 'Connect your GitHub repository',
    description: "Choose the repository with your app's code.",
    icon: GitHubIcon,
    color: '#2e374e',
    position: ['11.4%', '23%'],
    start: 1.7,
  },
  {
    label: 'App',
    title: 'Set up the application',
    description:
      "Choose your repository, your app's language, and how your app is built.",
    icon: AppIcon,
    color: '#fab01c',
    position: ['34.6%', '6.7%'],
    start: 2.3,
  },
  {
    label: 'Cloud',
    title: 'Connect your cloud',
    description:
      'Create an account with a cloud provider, add a payment method, and connect it to Devopness.',
    icon: CloudIcon,
    color: '#016ee9',
    position: ['65.4%', '6.7%'],
    start: 4,
  },
  {
    label: 'Server',
    title: 'Create the server',
    description:
      'Choose where your server runs and its size, then wait while Devopness sets it up.',
    icon: ServerIcon,
    color: '#537e8c',
    position: ['88.6%', '23%'],
    start: 5.7,
  },
  {
    label: 'Publish',
    title: 'Publish your app',
    description:
      'Devopness copies your code to your server and starts your app. In about 2 minutes, it is online.',
    icon: PublishIcon,
    color: '#388951',
    position: ['93%', '48%'],
    start: 7.4,
  },
]

const trace = keyframes`
  0% { stroke-dashoffset: 100; }
  14.2% { stroke-dashoffset: 77; }
  19.2% { stroke-dashoffset: 60; }
  33.3% { stroke-dashoffset: 40; }
  47.5% { stroke-dashoffset: 23; }
  61.7%, 93% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
`

const colorStep = (start: number) => keyframes`
  0%, ${(start / 12) * 100}% { filter: grayscale(1) opacity(0.65); }
  ${((start + 0.25) / 12) * 100}%, 93% { filter: none; }
  100% { filter: grayscale(1) opacity(0.65); }
`

const float = keyframes`
  50% { transform: translateY(-20px); }
`

const Scene = styled.div`
  position: relative;
  width: min(400px, 80%, 68svh);
  aspect-ratio: 504 / 622;
  margin: auto;
  background: url(${desk}) center / contain no-repeat;

  > img {
    position: absolute;
    top: calc(100% * 72 / 622);
    left: 0;
    width: 100%;
    height: auto;

    @media (prefers-reduced-motion: no-preference) {
      animation: ${float} 3.2s ease-in-out infinite;
    }
  }
`

const Path = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  fill: none;
  stroke-linecap: round;

  @media (prefers-reduced-motion: no-preference) {
    .progress {
      animation: ${trace} 12s linear infinite;
    }
  }
`

const List = styled.ol`
  position: absolute;
  inset: 0;
  padding: 0;
  margin: 0;
  list-style: none;
  font-family: ${getFont('roboto')}, Montserrat, sans-serif;
`

const Step = styled.li<{ $start: number; $color: string }>`
  --step-color: ${({ $color }) => $color};
  --repeat: infinite;
  --start: ${({ $start }) => $start}s;

  button {
    position: absolute;
    translate: -50% -24px;
    display: grid;
    justify-items: center;
    gap: 6px;
    border: 0;
    padding: 0;
    background: transparent;
    cursor: pointer;
    font: inherit;
    color: #2e374e;
  }

  button:focus-visible {
    outline: 2px solid ${getColor('purple.800')};
    outline-offset: 4px;
    border-radius: 10px;
  }

  .tile {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border-radius: 12px;
    color: white;
    background: var(--step-color);
    box-shadow: 0 4px 12px #2e374e29;
  }

  .tile img {
    align-self: center;
  }

  .App {
    color: #2e374e;
  }

  .label {
    padding: 3px 9px;
    border: 1px solid #c7cdda;
    border-radius: 14px;
    background: white;
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
  }

  @media (prefers-reduced-motion: no-preference) {
    .tile {
      animation: ${({ $start }) => colorStep($start)} 12s ease-in-out infinite;
    }

    button[aria-expanded='true'] .tile {
      --start: 0s;
      --repeat: 1;
      animation: none;
    }
  }
`

const Tip = styled.span`
  position: absolute;
  top: calc(48% + 64px);
  left: 50%;
  transform: translateX(-50%);
  width: min(290px, 100%);
  padding: 10px 14px;
  background: white;
  border: 1px solid #c7cdda;
  box-shadow: 0 6px 22px #2e374e24;
  border-radius: 10px;
  color: #4a526a;
  text-align: left;
  font-size: 13px;
  line-height: 20px;
  z-index: 2;
  visibility: hidden;
  opacity: 0;

  &[data-visible='true'] {
    visibility: visible;
    opacity: 1;
  }

  @media (prefers-reduced-motion: no-preference) {
    transition:
      opacity 0.25s ease-in,
      visibility 0s 0.25s;

    &[data-visible='true'] {
      transition: opacity 0.15s ease-out;
    }
  }

  strong {
    display: block;
    color: #2e374e;
  }
`

function DeploySteps() {
  const id = useId()
  const [active, setActive] = useState<number | null>(null)
  const arc = 'M 35 296 A 222 222 0 1 1 469 296'

  return (
    <Scene>
      <img
        src={boyOnClouds}
        width={504}
        height={290}
        alt=""
      />
      <Path
        viewBox="0 0 504 622"
        aria-hidden="true"
      >
        <defs>
          <mask id={id}>
            <path
              className="progress"
              d={arc}
              pathLength="100"
              stroke="white"
              strokeWidth="14"
              strokeDasharray="100"
            />
          </mask>
        </defs>
        <path
          d={arc}
          stroke="#abb4c5"
          strokeWidth="3"
          strokeDasharray="5 10"
        />
        <path
          d={arc}
          stroke={getColor('purple.800')}
          strokeWidth="4"
          strokeDasharray="5 10"
          mask={`url(#${id})`}
        />
      </Path>
      <List aria-label="The 6 steps to put your app online">
        {steps.map(
          (
            { label, title, description, icon: Icon, color, position, start },
            index
          ) => (
            <Step
              key={label}
              $color={color}
              $start={start}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setActive(null)
              }}
            >
              <button
                type="button"
                style={{ left: position[0], top: position[1] }}
                aria-label={`Step ${index + 1} of 6: ${title}`}
                aria-describedby={`${id}-${index}`}
                onClick={() => setActive(index)}
                aria-expanded={active === index}
              >
                <span
                  key={active === index ? 'replay' : 'cycle'}
                  className={`tile ${label}`}
                >
                  <Icon />
                </span>
                <span className="label">{label}</span>
              </button>
              <Tip
                role="tooltip"
                id={`${id}-${index}`}
                data-visible={active === index}
              >
                <strong>{title}</strong>
                {description}
              </Tip>
            </Step>
          )
        )}
      </List>
    </Scene>
  )
}

export { DeploySteps }
