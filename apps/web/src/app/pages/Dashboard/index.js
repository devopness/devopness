import React from 'react'

import DashboardHeader from 'app/components/DashboardHeader'
import DashboardDeployments from 'app/components/DashboardDeployments'
import DashboardSSHKeys from 'app/components/DashboardSSHKeys'
import Separator from 'app/components/core/Separator'

const Dashboard = (props) => {
  return (
    <div>
      <DashboardHeader className='Header' />

      <Separator />

      <DashboardDeployments />

      <Separator />

      <DashboardSSHKeys className='sshKeyDashboard' />
    </div>
  )
}

export default Dashboard
