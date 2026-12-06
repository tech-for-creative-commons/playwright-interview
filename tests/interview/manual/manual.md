- System Testing: complete application
- Unit testing: checks one small component.
- Integration testing: checks whether two or more combined modules or services work correctly together.

Agile Scrum ceremonies
-	Sprint planning:  review the user stories, acceptance criteria, scope, and risks
-	Backlog refinement
-	Stand-up
-	Sprint review
-	Sprint retrospective
-	Defect triage
-	Release planning/ go-live meetings

Three Amigos meeting? (grooming session)
-	BA, dev, tester
-	The purpose is to discuss a user story before development starts and make sure everyone has the same understanding.

![alt text](<Entry and Exit criteria.png>)


________________________________________
Question: Difference between Black Box and White Box testing
⭐️ Answer: The correct option is “Black Box testing is based on the functional specification document, whereas White Box testing can be started based on detailed design documents.”
•	Black Box testing checks the system from the user’s point of view without looking at the internal code.
•	It is based on requirements and functional specifications.
•	White Box testing checks the internal code, logic, branches, and paths, so detailed design or code knowledge is required.


________________________________________

💬 **Question**: How do I decide which scenarios to automate and which to keep manual?
⭐️ **Answer**: I select automation based on **business value, repetition, stability, and risk**.

- I automate high-value and repeatable scenarios, such as smoke tests, regression tests, critical loan workflows, API validations, data checks, and calculations. These tests run often and give fast feedback.
- I give priority to scenarios that are business-critical, high-risk, time-consuming, or require many data combinations. In my project, I automated loan creation, customer validation, credit decisions, financial spreading calculations, and end-to-end lending workflows.
- I also automate stable functionality where the user interface and requirements do not change frequently. With Playwright and JavaScript, I use reusable page objects, stable role-based or `data-testid` locators, and data-driven tests.
- I keep some scenarios manual when they need human judgment, such as exploratory testing, visual and usability checks, new features whose requirements are still changing, and one-time tests that do not provide enough return from automation.
- I also keep manual testing for scenarios that depend on special hardware, third-party systems that cannot be controlled, or complex setup that takes more time to automate than to execute manually.
- Before deciding, I consider maintenance effort, execution frequency, defect risk, and the time saved. I review this decision with the product owner, developer, and QA team.
- My goal is not to automate everything. My goal is to automate the **right scenarios** and use manual testing where human observation and exploration add more value.





💬 **Question**: Which test cases do I keep manual in my project?
⭐️ **Answer**: I keep a small set of cases manual when human judgment is more useful or when automation would not be stable or cost-effective.

- **Exploratory testing:** When a new feature is still changing, I manually explore different user flows and unexpected inputs to find unknown defects.
- **Usability and visual checks:** I manually verify whether screens are easy to use, labels are clear, fields are aligned, error messages are understandable, and the overall user experience is acceptable. Automation can check elements, but it cannot fully judge usability.
- **Frequently changing features:** If the user interface or business rules are changing often, I wait until the design and requirements become stable. Otherwise, the Playwright scripts would need constant updates.
- **One-time or low-risk scenarios:** If a test runs only once or very rarely, and it takes less time to execute manually than to create and maintain the script, I keep it manual.
- **Third-party or external integrations:** If I cannot control the external system, test data, or response, I use manual testing for some end-to-end checks. I still automate the parts that can be controlled, such as our application programming interface calls and response validation.
- **Visual documents and reports:** In loan workflows, I may manually review the final generated document or report for layout, readability, and business presentation. I automate data and calculation validation separately.
- **Special environment or recovery checks:** Some disaster recovery, browser-specific, or infrastructure checks may need manual observation during the first validation. After the process becomes stable, I automate repeatable checks where possible.

I still record these cases clearly and review them regularly, because a manual test is not permanently manual. When the feature becomes stable and the value is high, I convert it into Playwright, application programming interface, database, or performance automation.




