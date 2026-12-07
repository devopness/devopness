const textDefinitions = {
  cidrBlockTooltip:
    'An IP address range, using CIDR notation. \
    Example: 10.123.0.0/26. For a single IP address add the suffix /32 to the IP address, \
    example: the IP address 1.2.3.4 becomes 1.2.3.4/32 in CIDR notation',
  cidrBlockPlaceholder: '10.108.0.0/20',
  cidrBlockDetails: {
    subTitle: 'Provide details for your network.',
  },
  editableName: (
    resourceType:
      | 'network'
      | 'subnet'
      | 'ssh key'
      | 'cron job'
      | 'daemon'
      | 'network rule'
  ) => `The ${resourceType} name can be edited later`,
  input: {
    name: {
      label: 'Name',
    },
  },
  deploy: {
    button: {
      disabledTooltip: (resourceTypeHumanReadablePlural: string) =>
        `${resourceTypeHumanReadablePlural} cannot be deployed`,
    },
  },
}

export { textDefinitions }
