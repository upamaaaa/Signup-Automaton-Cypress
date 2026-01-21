import MailSlurp from "mailslurp-client";


Cypress.Commands.add("createEmailInbox", () => {
  const mailApiKey = Cypress.env("API_KEY");
  const mailClient = new MailSlurp({ apiKey: mailApiKey });

  return cy.wrap(mailClient.createInbox());
});


Cypress.Commands.add("getUnreadEmail", (inboxId) => {
  const mailApiKey = Cypress.env("API_KEY");
  const mailClient = new MailSlurp({ apiKey: mailApiKey });

  return cy.wrap(
    mailClient.waitController.waitForLatestEmail({
      inboxId: inboxId,
      unreadOnly: true,
      timeout: 60000, 
    }),
    { timeout: 60000 }
  );
});

Cypress.Commands.add("extractOtpFromEmail", (emailData) => {
  const otpMatch = emailData.body.match(/<p[^>]*>\s*(\d{6})\s*<\/p>/);

  const otpCode = otpMatch[1];
  return otpCode;
});
