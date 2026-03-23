const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      on("after:screenshot", (details)=>{
        return details;
      })
    },
  },
  screenshotOnRunFailure: true,
});
