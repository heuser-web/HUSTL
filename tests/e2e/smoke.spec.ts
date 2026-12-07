import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

/**
 * axe samples colors mid-animation, which reports false contrast failures while
 * things fade in. Scan the settled state: reduced motion turns CSS animations
 * off, and we wait for any Motion fade-ins to reach full opacity.
 */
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

test.describe("landing page", () => {
  test("shows the hero, the main CTA and every section", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/your campus/i)
    await expect(page.getByRole("link", { name: /get in with your \.edu/i })).toHaveAttribute("href", "/sign-in")
    for (const id of ["how", "safety", "earn", "faq", "waitlist"]) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }
  })

  test("waitlist form validates on the client before submitting", async ({ page }) => {
    await page.goto("/#waitlist")
    await page.getByLabel("your email").fill("not-an-email")
    await page.getByRole("button", { name: /put me on the list/i }).click()
    await expect(page.getByText("that email doesn't look right")).toBeVisible()
    await expect(page.getByText("what school are you at?")).toBeVisible()
  })

  test("has no serious accessibility violations", async ({ page }) => {
    expect(await seriousViolations(page, "/")).toEqual([])
  })
})

test.describe("styleguide", () => {
  test("renders every section", async ({ page }) => {
    await page.goto("/styleguide")
    for (const name of [
      "color",
      "type",
      "buttons",
      "forms",
      "pills & badges",
      "loading",
      "empty & error",
      "navigation",
    ]) {
      await expect(page.getByRole("heading", { name, exact: true })).toBeVisible()
    }
  })

  test("post chooser opens with all three options", async ({ page }) => {
    await page.goto("/styleguide#buttons")
    await page.locator("#buttons").getByRole("button", { name: "Post something" }).click()
    const dialog = page.getByRole("dialog")
    await expect(dialog.getByRole("link", { name: /post a task/i })).toBeVisible()
    await expect(dialog.getByRole("link", { name: /offer a service/i })).toBeVisible()
    await expect(dialog.getByRole("link", { name: /sell something/i })).toBeVisible()
  })

  test("has no serious accessibility violations", async ({ page }) => {
    expect(await seriousViolations(page, "/styleguide")).toEqual([])
  })
})

test.describe("PWA", () => {
  test("serves a valid manifest with installable icons", async ({ request }) => {
    const res = await request.get("/manifest.webmanifest")
    expect(res.ok()).toBe(true)
    const manifest = await res.json()
    expect(manifest.display).toBe("standalone")
    const sizes = manifest.icons.map((i: { sizes: string }) => i.sizes)
    expect(sizes).toEqual(expect.arrayContaining(["192x192", "512x512"]))
    expect(manifest.icons.some((i: { purpose?: string }) => i.purpose === "maskable")).toBe(true)
    for (const icon of manifest.icons as { src: string }[]) {
      expect((await request.get(icon.src)).ok()).toBe(true)
    }
  })

  test("serves the service worker and the offline page", async ({ request, page }) => {
    const sw = await request.get("/sw.js")
    expect(sw.ok()).toBe(true)
    expect(sw.headers()["cache-control"]).toContain("no-cache")
    await page.goto("/offline")
    await expect(page.getByRole("heading", { name: /no signal/i })).toBeVisible()
  })
})
