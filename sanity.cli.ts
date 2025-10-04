import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({

  
  
  api: {
    projectId: 'cp7188af',
    dataset: 'production'
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    appId: 'appId:js9xv328y3p7vz91om07plv5',
    autoUpdates: true,
  }
})
