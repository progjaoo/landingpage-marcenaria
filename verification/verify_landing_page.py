from playwright.sync_api import sync_playwright
import os

def run_cuj(page):
    # Navigate to the landing page
    page.goto("http://localhost:5173")
    page.wait_for_timeout(2000)

    # Scroll through the page to show all sections
    page.evaluate("window.scrollTo(0, 800)")
    page.wait_for_timeout(1000)
    page.evaluate("window.scrollTo(0, 1600)")
    page.wait_for_timeout(1000)
    page.evaluate("window.scrollTo(0, 2400)")
    page.wait_for_timeout(1000)
    page.evaluate("window.scrollTo(0, 3200)")
    page.wait_for_timeout(1000)
    page.evaluate("window.scrollTo(0, 4200)")
    page.wait_for_timeout(1000)
    page.evaluate("window.scrollTo(0, 5000)")
    page.wait_for_timeout(1000)
    page.evaluate("window.scrollTo(0, 6000)")
    page.wait_for_timeout(2000)

    # Take screenshot of the contact form
    page.screenshot(path="verification/screenshots/verification.png")

    # Fill the form
    page.get_by_label("Nome Completo").fill("João da Silva")
    page.wait_for_timeout(500)
    page.get_by_label("E-mail").fill("joao@exemplo.com")
    page.wait_for_timeout(500)
    page.get_by_label("Telefone / WhatsApp").fill("(11) 98888-7777")
    page.wait_for_timeout(500)
    page.get_by_label("Sua Mensagem").fill("Olá, gostaria de um orçamento para minha cozinha.")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="verification/videos",
            viewport={'width': 1280, 'height': 800}
        )
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
