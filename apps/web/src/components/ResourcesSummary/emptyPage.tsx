import React from 'react'
import { Button, Tooltip } from '@devopness/ui-react'
import NavigationLink from 'src/components/NavigationLink'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import type { Icon } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor, getFont } from 'src/helpers/theme'
import { isDefined } from 'src/utils/typeGuards'

const ICON_SIZE = 80 // size in px

/**
 * Contains the description of why to create this resource type
 *
 * Completes the sentence "Add <resource type> to ..."
 */
const resourceTypePluralToDescription = {
  applications: `
    manage and deploy it using Devopness web
    interface or through automated
    workflows.
  `,
  cronjobs: `
    schedule a task to run automatically
    at a specified frequency.
  `,
  daemons: `
    keep a program alive, always running
    with the number of configured processes.
  `,
  networks: `
    define custom network topology.
    Resources, such as ${label.servers} and ${label.applications},
    deployed to different ${label.networks}, will be
    completely isolated from each other.
  `,
  'network-rules': `
    control incoming and outgoing network traffic
    that is allowed to and from your servers,
    based on network port and source/destination
    IP address range.
  `,
  services: `
    manage background processes, such as web servers
    or databases, that ${label.applications}
    often rely.
  `,
  'ssh-keys': `
    ensure secure ${label.server} access by
    only the authorized ${label.sshKey}.
  `,
  'ssl-certificates': `
    secure communication between clients and
    ${label.applications}, ensuring data
    confidentiality and integrity.
  `,
  'virtual-hosts': `
    make an ${label.application} accessible
    on the internet, by server IP address or a domain
    name.
  `,
  servers: `
    manage and deploy resources.
  `,
  subnets: `
    define custom ${label.network} topology within a ${label.network}.
  `,
  projects: `
    group your infrastructure resources
    in a logical and organized way.
  `,
  'cloud-providers': `
    provision and manage cloud infrastructure resources
    with increased productivity, as Devopness allows you
    to manage multiple ${label.cloudProviders}
    accounts from a single platform.
  `,
  'source-providers': `
    access ${label.sourceProvider} content to deploy ${label.applications}.
  `,
  environments: `
    manage the different stages of your ${label.application}
    lifecycle or control infrastructure resources and software versions
    for individual customers.
  `,
  teams: `
    organize groups of people in any way that makes it more
    convenient to grant and revoke ${label.project}
    permissions.
  `,
  invitations: `
    a ${label.team} so people can collaborate to all
    ${label.environments} on which the ${label.team}
    has permissions.
  `,
  members: `
    a ${label.team} so people can collaborate to all
    ${label.environments} on which the ${label.team}
    has permissions.
  `,
  'team-memberships': `
    manage a ${label.team} permissions on the environment.
  `,
  roles: `
    organize permissions that can be re-used on ${label.teamMemberships}.
  `,
  variables: `
    customize related resource behavior, e.g NGINX,
    sysctl or php-fpm.
  `,
  pipelines: `
    automate your resources deployment
    by using customized ${label.pipelines} steps.
  `,
  files: `
    deploy a ${label.file}, or any other file,
    to the resource directory, ensuring a consistent
    resource deployment, as they can contain crucial
    information and settings for each ${label.environment}
    resource.
  `,
  credentials: `
    connect cloud provider and source provider accounts to
    deploy ${label.applications} and manage infrastructure
    resources.
  `,
  'api-tokens': `
  Authenticate and interact with Devopness
  API and SDKs securely. A Project ${label.apiToken}
  is a secure way to use our API, restricting the token scope to a single project.
`,

  'personal-access-tokens': `
  allow secure authentication
  with the Devopness API and SDKs, granting access
  to all your ${label.projects.toLowerCase()} and any shared ${label.projects.toLowerCase()}
  where you are a team member.
`,
  organizations: `
  group your ${label.projects} and teams in a logical and organized way,
  and manage your organization's members and permissions.
`,
} as const

type EmptyTabProps = {
  icon: Icon | undefined
  compact?: boolean
  title: string
  subtitle?: string
  description?: string
  buttonProps: Omit<
    React.ComponentPropsWithoutRef<typeof Button>,
    'children'
  > & {
    label: string
    url: string
    /** Shown in a tooltip when `disabled` is true */
    disabledTooltip?: string
  }
}

function EmptyPage({
  buttonProps: { disabledTooltip, ...buttonProps },
  compact = false,
  ...props
}: EmptyTabProps) {
  const Title = compact ? 'span' : 'h1'

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: compact ? 'flex-start' : 'center',
        alignItems: 'center',
        fontFamily: getFont('roboto'),
        color: getColor('blue.800'),
        height: compact ? 'auto' : '70vh',
        padding: compact ? '8px 0' : '0 16px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: compact ? 'row' : 'column',
          justifyContent: compact ? 'space-between' : 'start',
          alignItems: compact ? 'center' : undefined,
          flexWrap: compact ? 'wrap' : undefined,
          width: compact ? '100%' : undefined,
          gap: compact ? '12px' : '1.875rem',
        }}
      >
        <div
          hidden={compact}
          style={{
            /**
             * TODO: Remove this filter after resolving DVN-15573
             *
             * TL;DR
             *   1. ssl-certificate icon (shieldLock) is rendered as <img />;
             *   1. this how to apply color to <svg /> rendered in <img />;
             *   1. this solution is not ideal and should be removed in the future;
             *
             * This `filter` allows the color to be applied even for remote svg loaded from DEVOPNESS_ASSETS_URL
             *
             * Q: Why is this hotfix needed?
             * A: More info @ DVN-15573
             *
             * Q: Why 'brightness(0) saturate(100%)' ?
             * A: "
             * For this code to work well the starting color needs to be black.
             * If your icon set isn't black you can prepend "brightness(0) saturate(100%)"
             * to your filter property which will first turn the icon set to black.
             * "
             *
             * Q: What about the rest of the filter ?
             * A: It was generated using the tool hex-color-to-css-filter
             * with 'purple.275' hex as input
             *
             * @see {@link https://codepen.io/sosuke/pen/Pjoqqp}
             * @see {@link https://stackoverflow.com/a/53336754}
             * @see {@link https://isotropic.co/tool/hex-color-to-css-filter/ | hex-color-to-css-filter}
             * @see {@link https://devopness.atlassian.net/browse/DVN-15573 | DVN-15573}
             */
            filter:
              'brightness(0) saturate(100%) invert(91%) sepia(60%) saturate(5868%) hue-rotate(179deg) brightness(104%) contrast(101%)',
          }}
        >
          {isDefined(props.icon) &&
            iconLoader(props.icon, ICON_SIZE, getColor('purple.275'))}
        </div>
        <Title
          style={{
            margin: '0',
            fontSize: '1rem',
            fontWeight: 500,
            lineHeight: '1rem',
          }}
        >
          {props.title}
        </Title>
        {!compact && isDefined(props.subtitle || props.description) && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              maxWidth: '34rem',
              fontSize: '0.875rem',
            }}
          >
            {isDefined(props.subtitle) && (
              <p
                style={{
                  margin: '0',
                }}
              >
                {props.subtitle}
              </p>
            )}
            {isDefined(props.description) && (
              <p
                style={{
                  margin: '0',
                }}
              >
                {props.description}
              </p>
            )}
          </div>
        )}
        <ConditionalWrapper
          condition={!buttonProps.disabled}
          wrapper={(children) => {
            return (
              <NavigationLink
                to={buttonProps.url}
                hideUnderline
                hideUnderlineOnHover
              >
                {children}
              </NavigationLink>
            )
          }}
        >
          <Tooltip
            title={disabledTooltip ?? ''}
            disableHoverListener={!buttonProps.disabled || !disabledTooltip}
          >
            {/* A disabled button (with pointer-events disabled via
             * `noPointerEvents`) never receives hover events itself, so the
             * Tooltip needs a plain wrapper to attach its listeners to —
             * same technique as SubMenu's WrapperDiv. */}
            <span style={{ display: 'inline-block' }}>
              <Button
                {...buttonProps}
                noPointerEvents={!!buttonProps.disabled}
                style={{
                  ...buttonProps.style,
                  maxWidth: 'max-content',
                }}
              >
                {buttonProps.label}
              </Button>
            </span>
          </Tooltip>
        </ConditionalWrapper>
      </div>
    </div>
  )
}

export { EmptyPage, resourceTypePluralToDescription }
