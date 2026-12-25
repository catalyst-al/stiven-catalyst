"""Turn the PDF of a further book (after "Mall për Durrësin", which has scripts/book-pages.py) into the pages of
the online book reader. "Njeriu i Urtë" is set in A5 with WeasyPrint, in Albanian and in its English and German
translations ("The Good Man", "Der brave Mensch"), each set page for page in the same design. "Jeta në “ndërkohë”"
and its translations have their source in scripts/library-book/ (jeta-ne-nderkohe.html, life-in-the-meantime.html,
leben-im-vorerst.html), set for example with
    python3 -m weasyprint scripts/library-book/jeta-ne-nderkohe.html src/media/books/jeta-ne-nderkohe/jeta-ne-nderkohe.pdf

    pip install pymupdf pillow
    python3 scripts/library-pages.py path/to/njeriu-i-urte.pdf njeriu-i-urte          # the Albanian original
    python3 scripts/library-pages.py path/to/the-good-man.pdf njeriu-i-urte en        # a translation (en, de)

Writes (a translation into src/media/books/<slug>/<lang>/ and src/_data/library/<slug>-<lang>.json instead):
  src/media/books/<slug>/page-01.webp ...   one image per page, and page-01-2000.webp ... (scripts/page_images.py)
  src/media/books/<slug>/social.jpg         the preview for social media
  src/_data/library/<slug>.json             page list, chapters, the text, and the lines the site shows about it

Copy the PDF itself to src/media/books/<slug>/<slug>.pdf (a translation: src/media/books/<slug>/<lang>/<file>.pdf,
its name in BOOKS below) for the download, and after a new cover run
node scripts/thumbnails.mjs. Run this again whenever a new version of the PDF is ready. With --text-only at the
end it keeps the page images it made before and reads only the text again.

How the PDF is read (the layout of the book, by font size and style):
  6.6 pt italic at the top      the running head, left out
  8 pt at the bottom            the page number, left out
  letter-spaced capitals         KAPITULLI I, CHAPTER I, KAPITEL I, PJESA E PARË and the like: kickers
  17 pt bold                     the title of a part
  15 pt bold                     the title of a chapter
  10.6 pt bold                   the title of a section in a chapter
  italic                         an epigraph or a scene: shown as a quote
"""
import json
import re
import sys
from pathlib import Path

import pymupdf
from PIL import Image, ImageEnhance, ImageFilter

from page_images import save_page

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "_data" / "library"

# What the PDF does not say about itself, and the lines the site shows about the book in each language.
BOOKS = {
    "jeta-ne-nderkohe": {
        "title": "Jeta në “ndërkohë”",
        "subtitle": "Për punën, veten dhe vitet që kalojnë duke pritur",
        "author": "Stiven Janaqi",
        "language": "sq",
        "edition": "2026",
        # Not one of the author's books: listed as Coaching, on a page under /coaching/.
        "collection": "coaching",
        "editions": {
            "en": {"title": "Life in the “Meantime”", "subtitle": "On work, being yourself and the years spent waiting", "pdf": "life-in-the-meantime.pdf"},
            "de": {"title": "Leben im „Vorerst“", "subtitle": "Über die Arbeit, das eigene Ich und die Jahre des Wartens", "pdf": "leben-im-vorerst.pdf"},
        },
        "lede": {
            "sq": "Një libër pune i shkurtër për njerëzit që punojnë, i mbajnë premtimet dhe prapë kanë ndjesinë se jeta e vërtetë do të nisë pak më vonë. Për karrierën, titullin që mbajmë në xhep, trupin, familjen dhe vendimin për të qëndruar ose për të ikur.",
            "en": "A short workbook for people who work, keep their promises and still feel that their real life will begin a little later. On career, the title we carry in our pocket, the body, the family, and the decision to stay or to go.",
            "de": "Ein kurzes Arbeitsbuch für Menschen, die arbeiten, ihre Versprechen halten und trotzdem das Gefühl haben, dass ihr eigentliches Leben erst etwas später beginnt. Über Beruf, den Titel in der Tasche, den Körper, die Familie und die Entscheidung, zu bleiben oder zu gehen.",
        },
        "line": {
            "sq": "Gjashtë kapituj për punën, veten dhe vitet që kalojnë duke pritur, me ushtrime dhjetëminutëshe dhe një fletë-dorëzimi për veten. Falas, faqe pas faqeje.",
            "en": "Six chapters on work, being yourself and the years spent waiting, with ten-minute exercises and a handover sheet to yourself. Free, page by page.",
            "de": "Sechs Kapitel über die Arbeit, das eigene Ich und die Jahre des Wartens, mit Zehn-Minuten-Übungen und einem Übergabeblatt an sich selbst. Kostenlos, Seite für Seite.",
        },
    },
    "njeriu-i-urte": {
        "title": "Njeriu i Urtë",
        "subtitle": "Anatomia e thyerjes së përditshme",
        "author": "Stiven Janaqi",
        "language": "sq",
        "edition": "2026",
        # The translations: their title, subtitle and the name of their PDF; they share the lines below.
        "editions": {
            "en": {"title": "The Good Man", "subtitle": "Anatomy of an Everyday Breaking", "pdf": "the-good-man.pdf"},
            "de": {"title": "Der brave Mensch", "subtitle": "Anatomie des alltäglichen Zerbrechens", "pdf": "der-brave-mensch.pdf"},
        },
        "lede": {
            "sq": "Një libër për fjalën më të rrezikshme të gjuhës sonë: i urtë. Për zarfin mbi tavolinë në datën pesë, fletën e pallatit para zgjedhjeve, korridorin e spitalit, dhe një familje ku askush nuk është i keq.",
            "en": "A book about the most dangerous word in Albanian: i urtë, the quiet, sensible one. About the envelope on the desk on the fifth of the month, the list of voters in the building, the hospital corridor, and a family in which no one is bad.",
            "de": "Ein Buch über das gefährlichste Wort im Albanischen: i urtë, der Ruhige, Vernünftige. Über den Umschlag auf dem Tisch am Fünften des Monats, die Wählerliste im Wohnblock, den Krankenhausflur und eine Familie, in der niemand böse ist.",
        },
        "line": {
            "sq": "Dymbëdhjetë kapituj për fjalën \"i urtë\", për zarfin, listën e pallatit dhe çmimin e të ndenjurit drejt. Shfletoje faqe pas faqeje.",
            "en": "Twelve chapters on the word \"i urtë\", the good man, the envelope, the list of the building and the price of standing straight. Leaf through it page by page.",
            "de": "Zwölf Kapitel über das Wort \"i urtë\", den braven Menschen, den Umschlag, die Liste im Wohnblock und den Preis des aufrechten Gangs. Seite für Seite zum Blättern.",
        },
    },
}

RUNNING_HEAD = 7.0
CHAPTER = 14.0
SECTION = 10.55
TEXT_LEFT_SLACK = 4.0  # points: a line that starts further right than this begins a new paragraph


def clean(text):
    return re.sub(r"\s+", " ", text).strip()


def unspace(text):
    """'K A P I T U L L I \u00a0 I' -> 'KAPITULLI I': the letter-spaced kickers, whose words are parted by a
    no-break space."""
    return " ".join(word.replace(" ", "") for word in text.split("\u00a0") if word.strip())


def is_spaced(text):
    tokens = text.replace("\u00a0", " ").split()
    return len(tokens) >= 4 and all(len(token) == 1 for token in tokens)


def lines_of(page):
    out = []
    height = page.rect.height
    for block in page.get_text("dict")["blocks"]:
        if block["type"] != 0:
            continue
        for line in block["lines"]:
            spans = [s for s in line["spans"] if s["text"].strip()]
            if not spans:
                continue
            size = max(s["size"] for s in spans)
            bold = all("Bold" in s["font"] for s in spans)
            italic = all("Italic" in s["font"] for s in spans)
            text = "".join(s["text"] for s in line["spans"])
            x0, top = line["bbox"][0], line["bbox"][1]
            if size < RUNNING_HEAD and top < 60:
                continue  # running head
            if top > height - 50 and re.fullmatch(r"\s*[0-9ivxlc]{1,4}\s*", text):
                continue  # page number
            if re.fullmatch(r"\s*\*(?:\s*\*){2}\s*", text):
                continue  # * * *
            out.append({"text": text, "size": size, "bold": bold, "italic": italic, "x0": x0, "top": top})
    out.sort(key=lambda item: (round(item["top"], 1), item["x0"]))
    return out


def kind_of(line):
    size = line["size"]
    if is_spaced(line["text"]):
        raw = unspace(line["text"])
        numeral = re.fullmatch(r"(KAPITULLI|CHAPTER|KAPITEL) ([IVXL]+)", raw)
        return "kicker", (f"{numeral.group(1).capitalize()} {numeral.group(2)}" if numeral else raw.capitalize())
    if size >= CHAPTER:
        return "chapter", line["text"]
    if line["bold"] and size >= SECTION:
        return "section", line["text"]
    if line["italic"]:
        return "quote", line["text"]
    return "p", line["text"]


def blocks_of(page, number):
    lines = lines_of(page)
    for line in lines:
        line["kind"], line["clean"] = kind_of(line)
    # Where each kind of text starts on this page: a paragraph's first line stands further right (its indent).
    column = {}
    for line in lines:
        if line["kind"] in ("p", "quote"):
            key = (line["kind"], round(line["size"], 1))
            column[key] = min(column.get(key, line["x0"]), line["x0"])
    out = []
    previous = None
    for line in lines:
        kind, text, size = line["kind"], line["clean"], line["size"]
        key = (kind, round(size, 1))
        indented = kind in ("p", "quote") and line["x0"] > column.get(key, line["x0"]) + TEXT_LEFT_SLACK
        starts_new = (
            previous is None
            or previous["kind"] != kind
            or kind == "kicker"
            or line["top"] - previous["top"] > size * 1.85
            or (indented and re.search(r"[.!?…:\"”“»]$", previous["text"].strip()))
        )
        if starts_new:
            previous = {"kind": kind, "text": text, "page": number, "top": line["top"]}
            out.append(previous)
        else:
            previous["text"] += " " + text
            previous["top"] = line["top"]
    return [{"kind": b["kind"], "text": clean(b["text"]), "page": b["page"]} for b in out if clean(b["text"])]


def join_across_pages(blocks):
    """A paragraph cut by the end of a page continues on the next one."""
    joined = []
    for block in blocks:
        last = joined[-1] if joined else None
        if (
            last and last["kind"] == block["kind"] and block["kind"] in ("p", "quote")
            and block["page"] == last["page_end"] + 1
            and not re.search(r"[.!?…:\"”“»]$", last["text"])
        ):
            last["text"] += " " + block["text"]
            last["page_end"] = block["page"]
        else:
            joined.append({**block, "page_end": block["page"]})
    return [{"kind": b["kind"], "text": b["text"], "page": b["page"]} for b in joined]


def social(cover):
    """1200×630: the cover, standing on a blurred, darkened copy of itself."""
    canvas = cover.resize((1200, int(1200 * cover.height / cover.width))).crop((0, 300, 1200, 930))
    canvas = ImageEnhance.Brightness(canvas.filter(ImageFilter.GaussianBlur(30))).enhance(0.5)
    book = cover.resize((int(560 * cover.width / cover.height), 560))
    shadow = Image.new("RGBA", (book.width + 60, book.height + 60), (0, 0, 0, 0))
    shadow.paste(Image.new("RGBA", book.size, (0, 0, 0, 170)), (30, 30))
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    x, y = (1200 - book.width) // 2, 35
    canvas.paste(shadow, (x - 22, y - 14), shadow)
    canvas.paste(book, (x, y))
    return canvas


CONTENTS = ("PASQYRA E LËNDËS", "CONTENTS", "INHALT")
CHAPTER_WORDS = ("KAPITULLI", "CHAPTER", "KAPITEL")
AUTHOR_WORDS = ("AUTORIN", "AUTHOR", "AUTOR")


def main(pdf_path, slug, lang="sq", text_only=False):
    """text_only: keep the page images already made and only read the text again (much quicker)."""
    book = BOOKS[slug]
    edition = book["editions"][lang] if lang != "sq" else {}
    meta = {**book, "language": lang, **{key: edition[key] for key in ("title", "subtitle") if key in edition}}
    data_file = DATA / (f"{slug}.json" if lang == "sq" else f"{slug}-{lang}.json")
    kept = json.loads(data_file.read_text(encoding="utf8"))["pages"] if text_only else None
    doc = pymupdf.open(pdf_path)
    media = ROOT / "src" / "media" / "books" / slug / ("" if lang == "sq" else lang)
    url = f"/media/books/{slug}" + ("" if lang == "sq" else f"/{lang}")
    pdf_name = f"{slug}.pdf" if lang == "sq" else edition["pdf"]
    media.mkdir(parents=True, exist_ok=True)
    if not text_only:
        for old in media.glob("page-*.webp"):
            old.unlink()

    pages, blocks, chapters = [], [], []
    contents_page = None
    last = len(doc)
    for index, page in enumerate(doc):
        number = index + 1
        if text_only:
            pages.append(kept[index])
        else:
            image, entry = save_page(page, media, f"page-{number:02d}", url)
            pages.append({"number": number, **entry})
            if number == 1:
                social(image).save(media / "social.jpg", "JPEG", quality=84, optimize=True, progressive=True)
        if number == 1:
            continue  # the cover
        text = page.get_text()
        if any(word in text for word in CONTENTS) and "...." not in text and number < 12:
            contents_page = number
            continue  # the reader has its own table of contents
        if number <= 4 or number == last:
            continue  # half-title, title page, copyright; the back cover is the description
        found = blocks_of(page, number)
        # A chapter starts where its letter-spaced label (KAPITULLI I) stands above a title.
        for i, block in enumerate(found):
            if block["kind"] == "kicker" and block["text"].upper().startswith(CHAPTER_WORDS) and i + 1 < len(found) and found[i + 1]["kind"] == "chapter":
                label = block["text"].split()[-1].upper()
                chapters.append({"label": label, "title": found[i + 1]["text"], "page": number})
        blocks += found

    # The back cover: the description, the line in italics, and the note on the author.
    back = blocks_of(doc[last - 1], last)
    blurb, quote, author_note = [], "", []
    section = "blurb"
    for block in back:
        if block["kind"] == "kicker":
            section = "author" if any(word in block["text"].upper() for word in AUTHOR_WORDS) else "blurb"
            continue
        if section == "blurb":
            if block["kind"] == "quote":
                quote = block["text"]
            else:
                blurb.append(block["text"])
        else:
            author_note.append(block["text"])

    DATA.mkdir(parents=True, exist_ok=True)
    data_file.write_text(json.dumps({
        "slug": slug,
        "language": meta["language"],
        "title": meta["title"],
        "subtitle": meta["subtitle"],
        "author": meta["author"],
        "edition": meta["edition"],
        **({"collection": meta["collection"]} if "collection" in meta else {}),
        "pdf": f"{url}/{pdf_name}",
        "social": f"{url}/social.jpg",
        "pageCount": len(pages),
        "pages": pages,
        "chapters": chapters,
        "lede": meta["lede"],
        "line": meta["line"],
        "blurb": blurb,
        "quote": quote,
        "authorNote": " ".join(author_note),
        "text": join_across_pages(blocks),
    }, ensure_ascii=False, indent=1) + "\n", encoding="utf8")
    size = sum(f.stat().st_size for f in media.iterdir() if f.is_file()) / 1e6
    print(f"{len(pages)} pages, {len(chapters)} chapters (contents on page {contents_page}), {size:.1f} MB in {media.relative_to(ROOT)}")


if __name__ == "__main__":
    args = [arg for arg in sys.argv[1:] if arg != "--text-only"]
    if len(args) not in (2, 3) or args[1] not in BOOKS or (len(args) == 3 and args[2] not in BOOKS[args[1]]["editions"]):
        sys.exit(__doc__)
    main(*args, text_only="--text-only" in sys.argv)
