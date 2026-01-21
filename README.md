# Technology Stack
- Programming Language: JavaScript
- Testing Tool: Cypress
- Browser Used: Google Chrome
# Project Setup Guide

1. Install Node.js on your system. This is required to run Cypress and manage project dependencies.
2. Use Git to clone the repository to your local machine.
3. Move into the root folder of the project using the terminal.
4. Create `.env` file in the root directory.
5. Open your browser and create an account on the MailSlurp platform.
   - From the dashboard, generate an API key.
   - Add `API_KEY="mailslurp API key"` in `.env` file.
6. Install Dependencies using **npm install** commands.

## Running the Tests

1. Open cypress using **npx cypress open**
   - Choose E2E Testing
   - Choose Chrome as the browser
   - Start the test execution from the Cypress UI

2. Setup Environment

3. Test Data
   - A temporary email address is created automatically for each test run.
   - OTP verification is handled through MailSlurp’s test inbox service.

