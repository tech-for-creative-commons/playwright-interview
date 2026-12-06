<!-- Data-driven testing means running the same test multiple times with different input values. Instead of writing 5 separate tests for 5 user types, you write 1 test and supply 5 data sets. -->



const loginData = [
  { email: 'admin@test.com',   password: 'Admin@123',  role: 'Admin'   },
  { email: 'user@test.com',    password: 'User@123',   role: 'User'    },
  { email: 'manager@test.com', password: 'Mgr@123',    role: 'Manager' },
];

// Loop creates 3 separate tests automatically
for (const data of loginData) {
  test(`Login as ${data.role}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(data.email, data.password);
    await expect(page.locator('.role-label')).toHaveText(data.role);
  });
}