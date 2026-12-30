import CloudOutlined from '@mui/icons-material/CloudOutlined'
import RocketLaunchOutlined from '@mui/icons-material/RocketLaunchOutlined'
import SettingsOutlined from '@mui/icons-material/SettingsOutlined'
import github from 'src/assets/images/icons_svgs/github-white.svg'
import styled, { keyframes } from 'styled-components'

const tilt = keyframes`
  0%, 12%, 100% { transform: none; }
  3%, 7% { transform: rotate(-14deg); }
`

const rise = keyframes`
  0%, 100% { opacity: 0; transform: none; }
  4% { opacity: 1; }
  20% { opacity: 0; transform: translate(var(--drift), -80px); }
`

const confetti = keyframes`
  0%, 100% { opacity: 0; transform: none; }
  2% { opacity: 1; }
  10% { opacity: 0; transform: translate(var(--drift), -36px) rotate(180deg); }
`

const wire = keyframes`
  0%, 100% { opacity: 0; stroke-dashoffset: 100; }
  5% { opacity: 1; stroke-dashoffset: 0; }
  11% { opacity: 0; stroke-dashoffset: 0; }
`

const spark = keyframes`
  0%, 100% { opacity: 0; }
  5% { opacity: 1; transform: scale(1.4); }
  10% { opacity: 0; transform: scale(0.4); }
`

const slide = keyframes`
  0%, 10%, 100% { transform: none; }
  4% { transform: translateX(var(--shift)); }
`

const turn = keyframes`
  0%, 100% { opacity: 0; transform: none; }
  3% { opacity: 1; }
  12% { opacity: 0; transform: rotate(var(--turn)); }
`

const bounce = keyframes`
  0%, 10%, 100% { transform: none; }
  3% { transform: translateY(-6px); }
  6% { transform: translateY(2px); }
`

const light = keyframes`
  0%, 12%, 100% { background: white; }
  3%, 7% { background: #79f4a2; }
  5% { background: #e1ffed; }
`

const stack = keyframes`
  0%, 100% { opacity: 0; transform: translateY(8px); }
  4%, 8% { opacity: 1; transform: none; }
  14% { opacity: 0; transform: translateY(-18px); }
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
    bottom: 24px;
    left: 24px;
    width: 76px;
    height: 58px;
    overflow: visible;
    opacity: 1;
  }

  .cable path,
  .cable polygon {
    opacity: 0;
    transform-origin: 73px 3px;
  }

  .control {
    position: relative;
    width: 22px;
    height: 2px;
    background: currentColor;
  }

  .control::before {
    content: '';
    position: absolute;
    inset: -3px auto auto 8px;
    width: 6px;
    height: 8px;
    border-radius: 2px;
    background: currentColor;
    --shift: -6px;
  }

  .control:first-child::before {
    --shift: 6px;
  }

  .gear {
    color: #d89512;
    left: -36px;
    top: -12px;
    --turn: 180deg;
  }

  .gear + .gear {
    left: 38px;
    top: -21px;
    --turn: -180deg;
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
    border-color: #537e8c;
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
    .control::before,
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
      animation-name: ${spark};
    }
    .balloon,
    .cloud {
      animation-name: ${rise};
    }
    .confetti {
      animation-name: ${confetti};
    }
    .cable path {
      animation-name: ${wire};
      animation-timing-function: linear;
    }
    .cable polygon {
      animation-name: ${spark};
    }
    .control::before {
      animation-name: ${slide};
    }
    .gear {
      animation-name: ${turn};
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
    .blade.effect:nth-child(4) {
      animation-delay: calc(var(--start) + 0.12s);
    }
    .blade.effect:nth-child(5) {
      animation-delay: calc(var(--start) + 0.24s);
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

function GitHubIcon() {
  return (
    <Icon aria-hidden="true">
      <img
        src={github}
        alt=""
        width={24}
        height={24}
      />
      <svg
        className="effect cable"
        viewBox="0 0 76 58"
        fill="none"
      >
        <path
          d="M 0 58 Q 21 7 76 2"
          pathLength="100"
          stroke="#fab01c"
          strokeWidth="3"
          strokeDasharray="100"
        />
        <polygon
          points="73,-6 75,1 82,3 75,5 73,12 71,5 64,3 71,1"
          fill="#ffce33"
        />
      </svg>
    </Icon>
  )
}

function AppIcon() {
  return (
    <Icon aria-hidden="true">
      <span className="control" />
      <span className="control" />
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
  return (
    <Icon aria-hidden="true">
      <RocketLaunchOutlined className="rocket" />
      <i className="effect smoke" />
      <RocketLaunchOutlined
        className="effect flight"
        onAnimationStart={({ currentTarget }) => {
          const heading = currentTarget
            .closest('main')
            ?.querySelector('.cl-headerTitle')
          if (!heading) return
          const origin = currentTarget.getBoundingClientRect()
          const destination = heading.getBoundingClientRect()
          currentTarget.style.setProperty(
            '--flight-x',
            `${destination.left - origin.left - 28}px`
          )
          currentTarget.style.setProperty(
            '--flight-y',
            `${destination.top - origin.top}px`
          )
        }}
      />
    </Icon>
  )
}

export { AccountIcon, AppIcon, CloudIcon, GitHubIcon, PublishIcon, ServerIcon }
