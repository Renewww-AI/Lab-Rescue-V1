import asyncio
from playwright.async_api import async_playwright

async def verify():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        try:
            # Increase timeout for the dev server to start
            await page.goto("http://localhost:5173/", wait_until="networkidle", timeout=60000)

            # Check for the brand name (multiple occurrences expected: header, footer, etc.)
            brand_count = await page.get_by_text("Labrador Rescuers").count()
            print(f"Found 'Labrador Rescuers' {brand_count} times.")
            assert brand_count >= 2

            # Check for key sections
            await page.get_by_text("Adoptable Labs").first.wait_for()
            await page.get_by_text("Upcoming Events").first.wait_for()
            await page.get_by_text("Shop Lab Gear").first.wait_for()

            # Check for a specific dog
            await page.get_by_role("heading", name="Oso").wait_for()

            print("Visual elements verified successfully.")

            # Final screenshot
            await page.screenshot(path="/home/jules/verification/landing_page_final.png", full_page=True)
            print("Final screenshot saved.")

        except Exception as e:
            print(f"Verification failed: {e}")
            # Take a screenshot on failure to debug
            await page.screenshot(path="/home/jules/verification/failure.png")
            raise e
        finally:
            await browser.close()

if __name__ == "__main__":
    asyncio.run(verify())
