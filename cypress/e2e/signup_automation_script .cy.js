describe("Signup Automation", () => {
  it("should complete the signup process", () => {
    cy.createEmailInbox().then((inbox) => {
      cy.visit("https://authorized-partner.vercel.app");

      cy.contains("Get Started").click();

      cy.contains("I agree").click({ force: true });

      cy.contains("Continue").should("be.visible").click();

      cy.get('input[name="firstName"]').type("muskan");
      cy.get('input[name="lastName"]').type("tamang");
      cy.get('input[name="email"]').type(inbox.emailAddress);
      const phone = "98" + Math.floor(Math.random() * 100000000);
      cy.get('input[name="phoneNumber"]').type(phone);
      cy.get('input[name="password"]').type("Muskan@1234");
      cy.get('input[name="confirmPassword"]').type("Muskan@1234");
      cy.get('button[type="submit"]').click();

      cy.contains("Verify Code").should("be.visible");

      cy.getUnreadEmail(inbox.id).then((email) => {
        cy.extractOtpFromEmail(email).then((otp) => {
          cy.get("input[autocomplete='one-time-code']").type(otp);
          cy.contains("button", "Verify Code").should("be.enabled").click();
        });
      });
      cy.get("input[name='agency_name']").type(" muskanadvance");
      cy.get("input[name='role_in_agency']").type("OWNER");
      cy.get("input[name='agency_email']").type("MUKU@gmail.com");
      cy.get("input[name='agency_website']").type("www.MKad.com");
      cy.get("input[name='agency_address']").type("Germany");
      cy.get("button[role='combobox']").click();
      cy.contains("div", "France").click();
      cy.contains("div", "Canada").click();
      cy.contains("div", "Australia").click();
      cy.contains("button", "Next").should("be.enabled").click();

      cy.contains("label", "Years of Experience", { timeout: 20000 }).should(
        "be.visible",
      );

      cy.get("button[role='combobox']").should("be.visible").click();

      cy.get("[data-radix-popper-content-wrapper]", { timeout: 10000 })
        .contains("5 years")
        .should("be.visible")
        .click();

      cy.get("input[name='number_of_students_recruited_annually']").type("700");
      cy.get("input[name='focus_area']").type("postgraduate studies");
      cy.get("input[name='success_metrics']").type("100");
      cy.contains("label", "Test Prepration").click();
      cy.contains("label", "Career Counseling").click();
      cy.contains("button", "Next").should("be.enabled").click();

      cy.get("input[name='business_registration_number']").type("BRN123456");
      cy.get("button[role='combobox']").click();
      cy.contains("div", "France").click();
      cy.contains("div", "Canada").click();
      cy.contains("div", "Australia").click();
      cy.contains("label", "Universities").click();
      cy.contains("label", "Colleges").click();
      cy.contains("label", "Vocational School").click();
      cy.contains("label", "Other").click();

      cy.get("input[name='certification_details']").type(
        "Certified Education Consultant",
      );
      cy.get("input[type='file']")
        .first()
        .selectFile("cypress\\fixtures\\Testfile.docx", { force: true });
      cy.contains("button", "Submit").should("be.enabled").click();
    });
  });
});
