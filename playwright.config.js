// @ts-check
import {  defineConfig, devices } from '@playwright/test';
 
/** 
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
testDir: './tests', 
reporter :'html',
timeout : 40 *1000, // applicable for all steps

 expect :{

  timeout: 5000 // explicitily for assertion validation 

 },

  use: {     

    browserName : 'firefox',
  headless : false

      },




});``

module.exports = config


