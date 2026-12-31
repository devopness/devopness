import { useCallback, useEffect, useRef } from 'react'

import CloudOutlined from '@mui/icons-material/CloudOutlined'
import RocketLaunchOutlined from '@mui/icons-material/RocketLaunchOutlined'
import SettingsOutlined from '@mui/icons-material/SettingsOutlined'
import { iconLoader } from '@devopness/ui-react'
import styled, { keyframes } from 'styled-components'

// All effects share a 12-second clock with the path.
const at = (seconds: number) => `${(seconds / 12) * 100}%`

const tilt = keyframes`
  0%, ${at(1.2)}, 100% { transform: none; }
  ${at(0.15)}, ${at(0.75)} { transform: rotate(-12deg); }
  ${at(0.45)}, ${at(1.05)} { transform: rotate(12deg); }
`

const hat = keyframes`
  0%, 100% { opacity: 0; transform: scale(0.3); }
  ${at(0.35)}, ${at(2.4)} { opacity: 1; transform: none; }
  ${at(3.1)} { opacity: 0; transform: none; }
`

const rise = keyframes`
  0%, 100% { opacity: 0; transform: none; }
  ${at(0.3)} { opacity: 1; }
  ${at(1.92)} { opacity: 1; transform: translate(var(--drift), -84px); }
  ${at(2.4)} { opacity: 0; transform: translate(var(--drift), -112px); }
`

const cloudRise = keyframes`
  0%, 100% { opacity: 0; transform: none; }
  ${at(0.25)}, ${at(1.6)} { opacity: 1; transform: translate(var(--drift), -16px); }
  ${at(2.3)} { opacity: 0; transform: translate(var(--drift), -44px); }
`

const confetti = keyframes`
  0%, 100% { opacity: 0; transform: none; }
  2% { opacity: 1; }
  ${at(0.7)} { opacity: 0; transform: translate(var(--drift), -36px) rotate(180deg); }
`

const cablePath = 'M 0 50 C 4 2 32 -24 50 0'

const wire = keyframes`
  0% { opacity: 1; stroke-dashoffset: 100; }
  ${at(0.6)}, ${at(1.6)} { opacity: 1; stroke-dashoffset: 0; }
  ${at(2.3)}, 100% { opacity: 0; stroke-dashoffset: 0; }
`

const current = keyframes`
  0%, ${at(0.7)} { opacity: 0; stroke-dashoffset: 0; }
  ${at(0.72)} { opacity: 1; stroke-dashoffset: 0; }
  ${at(1.6)} { opacity: 1; stroke-dashoffset: -14; }
  ${at(2.3)}, 100% { opacity: 0; stroke-dashoffset: -24; }
`

const spark = keyframes`
  0%, ${at(0.6)}, 100% { opacity: 0; transform: scale(0.2); }
  ${at(0.76)} { opacity: 1; transform: scale(1.4); }
  ${at(1)} { opacity: 0; transform: scale(1); }
`

const plug = keyframes`
  0%, ${at(0.55)}, 100% { opacity: 0; }
  ${at(0.65)}, ${at(1.6)} { opacity: 1; }
  ${at(2.3)} { opacity: 0; }
`

const turn = keyframes`
  0%, 100% { opacity: 0; transform: none; }
  ${at(0.25)} { opacity: 1; }
  ${at(1.6)} { opacity: 1; transform: rotate(var(--turn)); }
  ${at(2.3)} { opacity: 0; transform: rotate(var(--turn)); }
`

const bounce = keyframes`
  0%, ${at(0.5)}, ${at(1)}, 100% { transform: none; }
  ${at(0.2)}, ${at(0.7)} { transform: translateY(-3px) scale(0.92, 1.08); }
  ${at(0.35)}, ${at(0.85)} { transform: scale(1.08, 0.92); }
`

const light = keyframes`
  0%, ${at(2.3)}, 100% { background: white; }
  ${at(0.12)}, ${at(1.6)} { background: #9eedbb; }
`

const blink = keyframes`
  0%, ${at(0.4)}, ${at(0.7)}, ${at(1)}, ${at(1.3)}, 100% { background: #9eedbb; }
  ${at(0.55)}, ${at(0.85)}, ${at(1.15)} { background: #2e374e; }
`

const stack = keyframes`
  0%, 100% { opacity: 0; transform: translateX(40px) rotate(20deg); }
  ${at(0.35)}, ${at(1.6)} { opacity: 1; transform: none; }
  ${at(2.3)} { opacity: 0; transform: translateY(-12px); }
`

const launch = keyframes`
  0%, 10%, 100% { transform: none; }
  1% { transform: translateX(-2px); }
  2% { transform: translateX(2px); }
  4% { transform: translateY(-4px); }
`

const flight = keyframes`
  0%, 100% { opacity: 0; transform: none; }
  1% { opacity: 1; }
  8% { transform: translate(calc(var(--flight-x) * 0.5), calc(var(--flight-y) * 0.5 - 65px)) rotate(25deg); }
  16.6667% { opacity: 1; transform: translate(var(--flight-x), var(--flight-y)) rotate(40deg); }
  22% { opacity: 0; transform: translate(var(--flight-x), var(--flight-y)) rotate(40deg); }
`

const smoke = keyframes`
  0%, 100% { opacity: 0; transform: none; }
  3% { opacity: 0.9; }
  10% { opacity: 0; transform: translate(-7px, 8px) scale(2); }
`

const Icon = styled.span`
  position: relative;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;

  .effect {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  .head {
    position: absolute;
    top: 1px;
    width: 10px;
    height: 10px;
    border: 2px solid white;
    border-radius: 50%;
  }

  .hat {
    bottom: 7px;
    left: -3px;
    border: 6px solid transparent;
    border-bottom: 11px solid #ffcf55;
  }

  .shoulders {
    position: absolute;
    bottom: 2px;
    width: 18px;
    height: 9px;
    border: 2px solid white;
    border-radius: 10px 10px 2px 2px;
  }

  .balloon {
    bottom: 24px;
    width: 14px;
    height: 17px;
    border-radius: 50%;
    background: #ff797a;
    --drift: -32px;
  }

  .balloon::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    height: 15px;
    border-left: 1px solid #a4a9bd;
  }

  .balloon:nth-of-type(2) {
    background: #fab01c;
    --drift: 0px;
  }

  .balloon:nth-of-type(3) {
    background: #48b8eb;
    --drift: 32px;
  }

  .confetti {
    width: 4px;
    height: 8px;
    background: #ffb51f;
    --drift: -40px;
  }

  .confetti:nth-of-type(5) {
    background: #ec65af;
    --drift: -18px;
  }

  .confetti:nth-of-type(6) {
    background: #189dd4;
    --drift: 18px;
  }

  .confetti:nth-of-type(7) {
    background: #4cba73;
    --drift: 40px;
  }

  .cable {
    /* Follow the distance between the two tiles as the scene scales. */
    bottom: calc(50% + 14px);
    left: calc(50% + 20px);
    width: calc(23.25cqw - 43px);
    height: calc(20.07cqw - 30px);
    overflow: visible;
    opacity: 1;
  }

  .cable path,
  .cable polygon,
  .cable rect {
    opacity: 0;
    transform-box: fill-box;
    transform-origin: center;
  }

  .gear {
    color: #d89512;
    left: -36px;
    top: -12px;
    --turn: 480deg;
  }

  .gear + .gear {
    left: 38px;
    top: -21px;
    --turn: -720deg;
  }

  .cloud {
    color: #229df3;
    bottom: 22px;
    --drift: -25px;
  }

  .cloud:nth-of-type(3) {
    --drift: 0px;
  }
  .cloud:nth-of-type(4) {
    --drift: 25px;
  }

  .blade {
    width: 22px;
    height: 9px;
    border: 2px solid white;
    border-radius: 2px;
  }

  .blade::before {
    content: '';
    display: block;
    margin: 1px 2px;
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: white;
  }

  .blade.effect {
    background: #537e8c;
    width: 32px;
    height: 8px;
    border: 1px solid #2e374e;
    top: -44px;
  }

  .blade.effect:nth-child(4) {
    top: -33px;
  }
  .blade.effect:nth-child(5) {
    top: -22px;
  }

  .flight {
    color: #388951;
    z-index: 3;
  }

  .smoke {
    background: #d8e4df;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    bottom: 0;
    left: 0;
  }

  @media (prefers-reduced-motion: no-preference) {
    .head,
    .hat,
    .balloon,
    .confetti,
    .cable path,
    .cable polygon,
    .cable rect,
    .gear,
    .cloud,
    .cloud-icon,
    .blade::before,
    .blade.effect,
    .rocket,
    .flight,
    .smoke {
      animation-duration: 12s;
      animation-delay: var(--start);
      animation-iteration-count: var(--repeat);
      animation-timing-function: ease-in-out;
    }

    .head {
      animation-name: ${tilt};
    }
    .hat {
      animation-name: ${hat};
    }
    .balloon {
      animation-name: ${rise};
    }
    .cloud {
      animation-name: ${cloudRise};
    }
    .confetti {
      animation-name: ${confetti};
    }
    .cable path {
      animation-name: ${wire};
      animation-timing-function: linear;
    }
    .cable .current {
      animation-name: ${current};
    }
    .cable polygon {
      animation-name: ${spark};
    }
    .cable rect {
      animation-name: ${plug};
    }
    .gear {
      animation-name: ${turn};
      animation-timing-function: linear;
    }
    .cloud-icon {
      animation-name: ${bounce};
    }
    .blade::before {
      animation-name: ${light};
    }
    .blade.effect {
      animation-name: ${stack};
    }
    .blade.effect::before {
      animation-name: ${blink};
    }
    .blade.effect:nth-child(4) {
      animation-delay: calc(var(--start) + 0.1s);
    }
    .blade.effect:nth-child(5) {
      animation-delay: calc(var(--start) + 0.2s);
    }
    .rocket {
      animation-name: ${launch};
    }
    .flight {
      animation-name: ${flight};
    }
    .smoke {
      animation-name: ${smoke};
    }
  }
`

function AccountIcon() {
  return (
    <Icon aria-hidden="true">
      <span className="head">
        <i className="effect hat" />
      </span>
      <span className="shoulders" />
      {[1, 2, 3].map((n) => (
        <i
          className="effect balloon"
          key={n}
        />
      ))}
      {[1, 2, 3, 4].map((n) => (
        <i
          className="effect confetti"
          key={n}
        />
      ))}
    </Icon>
  )
}

function GitRepoIcon() {
  return (
    <Icon aria-hidden="true">
      {iconLoader('branch', 24)}
      <svg
        className="effect cable"
        viewBox="0 0 50 50"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d={cablePath}
          pathLength="100"
          stroke="#2e374e"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="100"
        />
        <path
          className="current"
          d={cablePath}
          pathLength="100"
          stroke="#fab01c"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 12"
        />
        <rect
          x={45}
          y={-4}
          width={10}
          height={8}
          rx={2}
          fill="#2e374e"
          transform="rotate(40 50 0)"
        />
        <polygon
          points="57,-7 59,-2 64,0 59,2 57,7 55,2 50,0 55,-2"
          fill="#fab01c"
          stroke="#2e374e"
        />
      </svg>
    </Icon>
  )
}

function AppIcon() {
  return (
    <Icon aria-hidden="true">
      {iconLoader('devices', 24, '#2e374e')}
      <SettingsOutlined className="effect gear" />
      <SettingsOutlined className="effect gear" />
    </Icon>
  )
}

function CloudIcon() {
  return (
    <Icon aria-hidden="true">
      <CloudOutlined className="cloud-icon" />
      {[1, 2, 3].map((n) => (
        <CloudOutlined
          key={n}
          className="effect cloud"
          fontSize="small"
        />
      ))}
    </Icon>
  )
}

function ServerIcon() {
  return (
    <Icon aria-hidden="true">
      <span className="blade" />
      <span className="blade" />
      {[1, 2, 3].map((n) => (
        <span
          className="effect blade"
          key={n}
        />
      ))}
    </Icon>
  )
}

function PublishIcon() {
  const rocket = useRef<SVGSVGElement>(null)

  const updateDestination = useCallback(() => {
    const flight = rocket.current
    const heading = flight?.closest('main')?.querySelector('.cl-headerTitle')
    if (!flight || !heading || !flight.parentElement) return

    // Measure the stationary icon, even when the rocket is already in flight.
    const origin = flight.parentElement.getBoundingClientRect()
    const destination = heading.getBoundingClientRect()
    flight.style.setProperty(
      '--flight-x',
      `${destination.left - origin.left - 28}px`
    )
    flight.style.setProperty('--flight-y', `${destination.top - origin.top}px`)
  }, [])

  useEffect(() => {
    const main = rocket.current?.closest('main')
    if (!main) return

    const observer = new ResizeObserver(updateDestination)
    observer.observe(main)
    const heading = main.querySelector('.cl-headerTitle')
    if (heading) observer.observe(heading)
    window.addEventListener('resize', updateDestination)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateDestination)
    }
  }, [updateDestination])

  return (
    <Icon aria-hidden="true">
      <RocketLaunchOutlined className="rocket" />
      <i className="effect smoke" />
      <RocketLaunchOutlined
        ref={rocket}
        className="effect flight"
        onAnimationStart={updateDestination}
        onAnimationIteration={updateDestination}
      />
    </Icon>
  )
}

export { AccountIcon, AppIcon, CloudIcon, GitRepoIcon, PublishIcon, ServerIcon }
