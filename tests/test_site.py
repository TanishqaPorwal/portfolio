from html.parser import HTMLParser
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]


class PortfolioParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.scripts = []
        self.stylesheets = []
        self.sections = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if "id" in attributes:
            self.ids.add(attributes["id"])
        if tag == "a" and "href" in attributes:
            self.links.append(attributes["href"])
        if tag == "script" and "src" in attributes:
            self.scripts.append(attributes["src"])
        if tag == "link" and attributes.get("rel") == "stylesheet":
            self.stylesheets.append(attributes.get("href", ""))
        if tag == "section":
            self.sections.append(attributes.get("id", ""))


class PortfolioSiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.index = (ROOT / "index.html").read_text(encoding="utf-8")
        cls.styles = (ROOT / "styles.css").read_text(encoding="utf-8")
        cls.script = (ROOT / "main.js").read_text(encoding="utf-8")
        cls.content = (ROOT / "content.js").read_text(encoding="utf-8")
        cls.parser = PortfolioParser()
        cls.parser.feed(cls.index)

    def test_required_sections_exist(self):
        self.assertTrue({"about", "experience", "projects", "education", "skills", "life", "contact"}.issubset(self.parser.ids))

    def test_local_assets_are_present(self):
        self.assertIn("styles.css", self.parser.stylesheets)
        self.assertIn("content.js", self.parser.scripts)
        self.assertIn("main.js", self.parser.scripts)
        self.assertTrue((ROOT / "styles.css").is_file())
        self.assertTrue((ROOT / "main.js").is_file())
        for asset in ("assets/images/headshot.jpg", "assets/docs/resume.pdf", "assets/logos/cmu-logo.png", "assets/logos/tcs-logo.png", "assets/logos/aitglobal-logo.png", "assets/logos/medicaps-logo.png", "assets/projects/safesure.svg"):
            self.assertTrue((ROOT / asset).is_file(), asset)

    def test_navigation_targets_are_valid(self):
        internal_links = [link[1:] for link in self.parser.links if link.startswith("#")]
        self.assertGreater(len(internal_links), 0)
        self.assertTrue(set(internal_links).issubset(self.parser.ids))

    def test_responsive_and_accessible_foundations(self):
        self.assertRegex(self.styles, r"@media\s*\(max-width:\s*\d+px\)")
        self.assertIn("prefers-reduced-motion", self.styles)
        self.assertIn('aria-label="Toggle navigation"', self.index)
        self.assertIn('role="status"', self.index)

    def test_interactions_are_progressively_enhanced(self):
        self.assertIn("IntersectionObserver", self.script)
        self.assertIn("aria-expanded", self.script)
        self.assertIn("pointerdown", self.script)
        self.assertIn("navigator.clipboard", self.script)

    def test_page_has_no_placeholder_content(self):
        self.assertNotRegex(self.index, re.compile(r"lorem ipsum|placeholder", re.I))
        self.assertNotRegex(self.content, re.compile(r"lorem ipsum|placeholder", re.I))

    def test_requested_content_corrections_are_applied(self):
        self.assertEqual(self.content.count('title: "Safesure"'), 1)
        self.assertNotIn("Product Idea Workbook", self.content)
        self.assertIn('logo: "assets/logos/medicaps-logo.png"', self.content)
        self.assertNotIn('logo: "assets/logos/medicaps.png"', self.content)

    def test_plant_and_contact_interactions_use_the_requested_theme(self):
        self.assertIn('"#hero-sprout"', self.script)
        self.assertNotIn("heroSproutTaps", self.script)
        self.assertIn("transform-origin: bottom center", self.styles)
        self.assertIn("background: var(--blue)", self.styles)
        self.assertIn(".contact { color: var(--ink); background: var(--blue); }", self.styles)


if __name__ == "__main__":
    unittest.main()
