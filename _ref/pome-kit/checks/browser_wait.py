"""Poll a trusted test predicate from Playwright without evaluating strings inside the game."""
import asyncio


async def wait_until(page, expression):
    async with asyncio.timeout(15):
        while not await page.evaluate(expression):
            await asyncio.sleep(.04)
