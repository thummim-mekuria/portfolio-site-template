import json
from pathlib import Path

from jinja2 import Environment, FileSystemLoader

ROOT = Path(__file__).parent
env = Environment(loader=FileSystemLoader(ROOT / "templates"))
settings = json.loads((ROOT / "settings.json").read_text())

index_template = env.get_template("index.html.j2")
(ROOT / "index.html").write_text(index_template.render(**settings))

page_template = env.get_template("page.html.j2")
built = ["index.html"]
for page in settings.get("pages", []):
    html = page_template.render(name=settings["name"], page=page)
    (ROOT / f"{page['slug']}.html").write_text(html)
    built.append(f"{page['slug']}.html")

print("Built:", ", ".join(built))
