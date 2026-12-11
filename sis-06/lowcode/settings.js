// Node-RED settings for this exercise: this computer only, no account, no keys.
module.exports = {
  uiHost: '127.0.0.1',
  uiPort: 1881,
  flowFile: 'flows.json',
  flowFilePretty: true,
  fileWorkingDirectory: __dirname, // the seat list is saved next to this file
  credentialSecret: false,         // the flow has no credentials to encrypt
  telemetry: { enabled: false, updateNotification: false },
  logging: { console: { level: 'info', metrics: false, audit: false } },
  editorTheme: { tours: false, projects: { enabled: false } },
};
