import React from 'react'

import Button from 'src/components/Button'
import Link from 'src/components/Link'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor, getFont } from 'src/helpers/theme'
import { isDefined } from 'src/utils/type-guards'

const ICON_SIZE = 80 // size in px

/**
 * Contains the description of why to create this resource type
 *
 * Completes the sentence "Add <resource type> to ..."
 */
const resourceTypePluralToDescription = {
  applications: `
    manage and deploy directly by web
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
    define custom network topology within a ${label.network}.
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
} as const

type EmptyTabProps = {
  icon: IconType | undefined
  title: string
  subtitle?: string
  description: string
  buttonProps: Omit<
    React.ComponentPropsWithoutRef<typeof Button>,
    'children'
  > & {
    label: string
    url: string
  }
}

function EmptyPage({ buttonProps, ...props }: EmptyTabProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: getFont('robotoDefault'),
        color: getColor('tailwind.blue.800'),
        height: '70vh',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
          gap: '1.875rem',
        }}
      >
        {isDefined(props.icon) &&
          props.icon !== '' &&
          iconLoader(props.icon, ICON_SIZE, getColor('tailwind.purple.275'))}
        <h1
          style={{
            margin: '0',
            fontSize: '1rem',
            fontWeight: 500,
            lineHeight: '1rem',
          }}
        >
          {props.title}
        </h1>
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
            <p style={{ margin: '0' }}>{props.subtitle}</p>
          )}
          <p style={{ margin: '0' }}>{props.description}</p>
        </div>
        <ConditionalWrapper
          condition={!buttonProps.disabled}
          wrapper={(children) => (
            <Link
              to={buttonProps.url}
              hideUnderline
              hideUnderlineOnHover
            >
              {children}
            </Link>
          )}
        >
          <Button
            {...buttonProps}
            style={{
              ...buttonProps.style,
              maxWidth: 'max-content',
            }}
          >
            {buttonProps.label}
          </Button>
        </ConditionalWrapper>
      </div>
    </div>
  )
}

export { EmptyPage, resourceTypePluralToDescription }
