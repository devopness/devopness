import { useEffect, useId, useState } from 'react'

import { getColor, getFont } from '@devopness/ui-react'
import boyOnClouds from 'src/assets/images/boy-on-clouds.svg'
import desk from 'src/assets/images/sign-up-desk.svg'
import styled, { keyframes } from 'styled-components'

import {
  AccountIcon,
  AppIcon,
  CloudIcon,
  GitRepoIcon,
  PublishIcon,
  ServerIcon,
} from './DeployStepIcons'

const steps = [
  {
    label: 'Sign up',
    title: 'Create your account',
    description: "Your Devopness account. You're creating it now.",
    icon: AccountIcon,
    color: getColor('purple.800'),
    position: ['6.91%', '47.61%'],
    start: 0,
  },
  {
    label: 'Git repo',
    title: 'Connect your Git repository',
    description:
      "Choose the repository with your app's code from GitHub, GitLab or Bitbucket.",
    icon: GitRepoIcon,
    color: '#2e374e',
    position: ['11.4%', '23%'],
    start: 1.7,
  },
  {
    label: 'App setup',
    title: 'Set up the application',
    description:
      "Choose your repository, your app's language, and how your app is built.",
    icon: AppIcon,
    color: '#fab01c',
    position: ['34.65%', '6.74%'],
    start: 2.3,
  },
  {
    label: 'Cloud',
    title: 'Connect your cloud',
    description:
      'Create an account with a cloud provider, add a payment method, and connect it to Devopness.',
    icon: CloudIcon,
    color: '#016ee9',
    position: ['65.35%', '6.74%'],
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
    label: 'Deploy',
    title: 'Deploy your app',
    description:
      'Devopness copies your code to your server and starts your app. In about 2 minutes, it is online.',
    icon: PublishIcon,
    color: '#57b261',
    position: ['93.09%', '47.61%'],
    start: 7.4,
  },
]

const trace = keyframes`
  0% { stroke-dashoffset: 100; }
  14.2% { stroke-dashoffset: 77; }
  19.2% { stroke-dashoffset: 60; }
  33.3% { stroke-dashoffset: 40; }
  47.5% { stroke-dashoffset: 23; }
  61.7%, 93.3333% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
`

const colorStep = (start: number) => keyframes`
  0%, ${(start / 12) * 100}% { filter: grayscale(1); }
  ${((start + 0.25) / 12) * 100}%, 93.3333% { filter: none; }
  100% { filter: grayscale(1); }
`

const float = keyframes`
  50% { transform: translateY(-20px); }
`

const Scene = styled.div`
  position: relative;
  container-type: inline-size;
  width: min(400px, 80%, 68svh);
  aspect-ratio: 504 / 622;
  margin: auto;

  > img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: auto;
  }

  .character {
    top: calc(100% * 72 / 622);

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

  .tile.replay {
    display: none;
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

    /* Keep the original animation in sync with the path during a replay. */
    button[aria-expanded='true'] .tile:not(.replay) {
      visibility: hidden;
    }

    .tile.replay {
      display: grid;
      position: absolute;
      top: 0;
      left: 50%;
      translate: -50% 0;
      --start: 0s;
      --repeat: 1;
      animation: none;
    }
  }
`

const Tip = styled.span`
  position: absolute;
  top: calc(23% + 56px);
  left: 50%;
  transform: translateX(-50%);
  width: min(216px, 100%);
  padding: 8px 16px;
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
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const active = hovered ?? focused
  const arc = 'M 35 296 A 222 222 0 1 1 469 296'

  useEffect(() => {
    if (active === null) return

    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setHovered(null)
        setFocused(null)
      }
    }

    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [active])

  return (
    <Scene>
      <img
        src={desk}
        width={504}
        height={622}
        alt=""
      />
      <img
        className="character"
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
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setFocused(index)}
              onBlur={() => setFocused(null)}
            >
              <button
                type="button"
                style={{ left: position[0], top: position[1] }}
                aria-label={`Step ${index + 1} of 6: ${title}`}
                aria-describedby={`${id}-${index}`}
                onClick={(event) => event.currentTarget.focus()}
                aria-expanded={active === index}
              >
                <span className="tile">
                  <Icon />
                </span>
                {active === index && (
                  <span
                    className="tile replay"
                    aria-hidden="true"
                  >
                    <Icon />
                  </span>
                )}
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
