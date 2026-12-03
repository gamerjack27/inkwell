// e2e/publish-flow.spec.js
//
// Same user journey once per viewport (Section 4.1), now entirely
// through the UI: register, publish, see the post with its author,
// log out, log back in. Each viewport makes 2 auth requests.

import { test, expect, devices } from "@playwright/test";

const viewports = [
  { name: "mobile", viewport: devices["iPhone 13"].viewport },
  { name: "tablet", viewport: devices["iPad Mini"].viewport },
  { name: "desktop", viewport: { width: 1280, height: 800 } },
];

for (const viewport of viewports) {
  test.describe(`publish flow — ${viewport.name}`, () => {
    test.use({ viewport: viewport.viewport });

    test("a new user can register, publish, log out and log back in", async ({ page }) => {
      // per-run suffix so repeated runs on the same database don't collide
      const runId = Date.now();
      const email = `e2e-${viewport.name}-${runId}@example.com`;
      const displayName = `E2E${viewport.name}${runId}`;
      const title = `Hello from ${viewport.name} (${runId})`;

      // register through the UI, which also signs the user in
      await page.goto("http://localhost:5173/register");
      await page.getByLabel("Display name").fill(displayName);
      await page.getByLabel("Email").fill(email);
      await page.getByLabel("Password").fill("correcthorse");
      await page.getByRole("button", { name: "Register" }).click();

      await expect(page).toHaveURL("http://localhost:5173/");
      await expect(page.getByText(`Signed in as ${displayName}`)).toBeVisible();

      // publish a post
      await page.getByRole("link", { name: "Write", exact: true }).click();
      await page.getByLabel("Title").fill(title);
      await page.getByLabel("Body").fill("Published end to end.");
      await page.getByRole("button", { name: "Publish" }).click();

      // check the navigation first, so a failed publish can't pass just
      // because the title is still sitting in the unsubmitted form
      await expect(page).toHaveURL("http://localhost:5173/");
      const post = page.getByRole("listitem").filter({ hasText: title });
      await expect(post.getByRole("heading", { name: title })).toBeVisible();
      await expect(post.getByText(`By ${displayName}`)).toBeVisible();

      // log out: the signed-in links go away
      await page.getByRole("button", { name: "Log out" }).click();
      await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();
      await expect(page.getByRole("link", { name: "Write", exact: true })).toHaveCount(0);

      // log back in with the same account
      await page.getByRole("link", { name: "Log in" }).click();
      await page.getByLabel("Email").fill(email);
      await page.getByLabel("Password").fill("correcthorse");
      await page.getByRole("button", { name: "Log In" }).click();

      await expect(page).toHaveURL("http://localhost:5173/");
      await expect(page.getByText(`Signed in as ${displayName}`)).toBeVisible();
    });
  });
}
