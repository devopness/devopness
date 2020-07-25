import applications from 'assets/images/applications_module.svg'
import cron_jobs from 'assets/images/cron_jobs_module.svg'
import daemons from 'assets/images/daemons_module.svg'
import environments from 'assets/images/environments_module.svg'
import network_rules from 'assets/images/network_rules_module.svg'
import servers from 'assets/images/servers_module.svg'
import ssh_keys from 'assets/images/ssh_keys_module.svg'
import services from 'assets/images/services_module.svg'
import source_providers from 'assets/images/source_providers_module.svg'

const empty_module_table = {
  applications,
  cron_jobs,
  daemons,
  environments,
  network_rules,
  servers,
  ssh_keys,
  services,
  source_providers
}

const currentRoute = () => {
  if (location.pathname.includes('applications')) {
    return {
      empty_module_table,
      stroke: '#786efd',
      background: '#f2f2fa',
    }
  } else if (location.pathname.includes('environments')) {
    return {
      empty_module_table,
      stroke: '#FF8700',
      background: '#FFF6F0'
    }
  } else if (location.pathname.includes('servers')) {
    return {
      empty_module_table,
      stroke: '#0496F5',
      background: '#EBFAFB'
    }
  } else if (location.pathname.includes('ssh-keys')) {
    return {
      empty_module_table,
      stroke: '#F67771',
      background: '#FFF3F3'
    }
  } else if (location.pathname.includes('cronjobs')) {
    return {
      empty_module_table,
      stroke: '#A39015',
      background: '#F6F4E7'
    }
  } else if (location.pathname.includes('daemons')) {
    return {
      empty_module_table,
      stroke: '#537E8C',
      background: '#EDF2F3'
    }
  } else if (location.pathname.includes('network')) {
    return {
      empty_module_table,
      stroke: '#F8BF4D',
      background: '#FFF9F0'
    }
  } else if (location.pathname.includes('services')) {
    return {
      stroke: '#B5A7A2',
      background: '#FAF8F1'
    }
  } else if (location.pathname.includes('source-providers')) {
    return {
      empty_module_table,
      stroke: '#786efd',
      background: '#f2f2fa',
    }
  } else {
    return {
      empty_module_table,
      stroke: '#dfe6ff',
      background: '#FFF'
    }
  }
}

export default currentRoute
