import { textDefinitions as textDefinitionsBase } from 'src/utils/text-definitions'

const textDefinitions = {
  name: {
    label: 'Name',
    tooltip: textDefinitionsBase.editableName('network rule'),
    placeholder: 'My network rule',
  },
  direction: {
    label: 'Direction',
    tooltip:
      'The direction of network traffic a network rule is applied. \
    Inbound applies to ingress/incoming traffic originating from outside into your network. \
    Outbound applies to egress traffic, originating inside your network to external networks.',
  },
  protocol: {
    label: 'Protocol',
    tooltip: 'The network protocol through which traffic will be allowed',
  },
  cidrBlock: {
    label: 'CIDR block / IP range',
  },
  port: {
    label: 'Port',
    tooltip:
      'Network port to be considered by this rule. Must be at least 1. Must not be greater than 65535.',
  },
}

export { textDefinitions }
