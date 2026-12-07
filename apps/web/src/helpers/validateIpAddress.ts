import isCidr from 'is-cidr'

const incorrectIpAddressMsg =
  'Please enter a valid IP address. Example: 192.168.1.1'

const validateIpAddress = (value: string) =>
  isCidr.v4(`${value}/32`) || isCidr.v6(`${value}/128`)
    ? true
    : incorrectIpAddressMsg

export { incorrectIpAddressMsg, validateIpAddress }
