import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

const ROUTES = [
  "/home",
  "/search",
  "/inbox",
  "/inbox/jordan-couch",
  "/notifications",
  "/profile",
  "/earnings",
  "/tasks/couch-to-virginia-st",
  "/tasks/airport-run-friday",
  "/services/fades-by-marcus",
  "/market/chem-121-textbook",
  "/u/priya",
  "/post/task",
  "/post/service",
  "/post/listing",
  "/admin",
  "/sign-in",
  "/credits",
]

async function seriousViolations(page: Page, path: string) {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(path)
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll<HTMLElement>("[style*='opacity']")).every(
      (el) => getComputedStyle(el).opacity === "1" || el.closest("[aria-hidden='true']"),
    ),
  )
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()
  return results.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target.join(" ")) }))
}

test.describe("demo app", () => {
  for (const route of ROUTES) {
    test(`${route} renders`, async ({ page }) => {
      const res = await page.goto(route)
      expect(res?.status()).toBe(200)
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible()
    })
  }

  test("unknown ids show the not-found page", async ({ page }) => {
    // With partial prerendering the shell can stream before notFound() runs, so
    // assert on what people see rather than on the status code.
    await page.goto("/tasks/does-not-exist")
    await expect(page.getByRole("heading", { name: /that page wandered off/i })).toBeVisible()
  })

  test("the .edu gate sends gmail to the waitlist and unr.edu to the code step", async ({ page }) => {
    await page.goto("/sign-in")
    await page.getByLabel("School email").fill("someone@gmail.com")
    await page.getByRole("button", { name: /send my code/i }).click()
    await expect(page.getByRole("heading", { name: /isn't at your school yet/i })).toBeVisible()

    await page.getByRole("button", { name: /use a different email/i }).click()
    await page.getByLabel("School email").fill("alex@student.unr.edu")
    await page.getByRole("button", { name: /send my code/i }).click()
    await expect(page.getByRole("heading", { name: /check your inbox/i })).toBeVisible()
    await page.getByLabel("6-digit code").fill("123456")
    await page.getByRole("button", { name: "Verify" }).click()
    await page.getByLabel("Name").fill("Alex Moreno")
    await page.getByRole("button", { name: "Continue" }).click()
    await page.getByRole("button", { name: "Skip" }).click()
    await page.getByRole("radio", { name: /want to earn/i }).click()
    await page.getByRole("button", { name: /take me to campus/i }).click()
    await expect(page).toHaveURL(/\/home$/)
  })

  test("the brief's example sentence fills in the task form", async ({ page }) => {
    await page.goto("/post/task")
    await page.getByRole("button", { name: /use the example/i }).click()
    await page.getByRole("button", { name: /fill it in for me/i }).click()
    await expect(page.getByLabel("Title")).toHaveValue(
      "Help me move a couch from Argenta Hall to an apartment off Virginia St",
    )
    await expect(page.getByLabel("Pay")).toHaveValue("$40")
    await expect(page.getByLabel("When")).toHaveValue("Tomorrow, around 3:00 PM")
    await expect(page.getByLabel("Pickup spot")).toHaveValue("Argenta Hall")
    await expect(page.getByRole("button", { name: "Moving", pressed: true })).toBeVisible()
    await expect(page.getByText(/^Suggested: \$\d+/)).toBeVisible()
  })

  test("a prohibited post is blocked", async ({ page }) => {
    await page.goto("/post/task")
    await page.getByLabel("Title").fill("Will write your essay overnight")
    await page.getByLabel("Pay").fill("$50")
    await page.getByRole("button", { name: /post task/i }).click()
    await expect(page.getByRole("alert").filter({ hasText: /graded work/i })).toBeVisible()
  })

  test("chat nudges people to keep contact info on HUSTL", async ({ page }) => {
    await page.goto("/inbox/jordan-couch")
    await expect(page.getByText(/keep it on hustl for your protection/i).first()).toBeVisible()
    await page.getByLabel("Message Jordan").fill("just venmo me instead")
    await expect(page.getByRole("status").filter({ hasText: /held payment/i })).toBeVisible()
  })

  for (const route of [
    "/home",
    "/tasks/couch-to-virginia-st",
    "/services/fades-by-marcus",
    "/market/mini-fridge",
    "/sign-in",
    "/earnings",
  ]) {
    test(`${route} has no serious accessibility violations`, async ({ page }) => {
      expect(await seriousViolations(page, route)).toEqual([])
    })
  }
})
