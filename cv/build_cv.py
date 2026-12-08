"""Build Tasif Hossain Emon's CV as .docx (editable in Google Docs / Word) and HTML (for PDF)."""
import html
import sys
from docx import Document
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Mm, Inches

OUT_DOCX, OUT_HTML = sys.argv[1], sys.argv[2]

NAME = "Tasif Hossain Emon"
TITLE = "Lead Game Designer · Level Designer"
CONTACT = [
    ("Dhaka, Bangladesh", None),
    ("tasif.grandfleet@gmail.com", "mailto:tasif.grandfleet@gmail.com"),
    ("+880 1979 648494", "tel:+8801979648494"),
]
LINKS = [
    ("tasifhe.grandfleet.studio", "https://www.tasifhe.grandfleet.studio"),
    ("linkedin.com/in/tasif-hossain-emon", "https://www.linkedin.com/in/tasif-hossain-emon-70b372202/"),
    ("github.com/tasifHE", "https://github.com/tasifHE"),
]

SUMMARY = (
    "Lead game designer with six years in Unity across mobile and PC. Co-founder of GRANDFLEET, "
    "where I design and build our own puzzle and casual games for Google Play, and Lead Game Designer "
    "at Ghost Interactive. I design levels, systems and progression, and prototype them myself in C#."
)

EXPERIENCE = [
    ("Co-founder & Lead Game Designer", "GRANDFLEET", "Jan 2020 – Present", [
        "Co-founded the studio; shipped Drawnscape, ASMR Fruit Merge and Drive-Train on Google Play.",
        "Built Parcel Jam solo, end to end: game design, code and all 150 levels.",
        "Lead level design and implementation across titles, and mentor the level design team.",
        "Drive new game and level concepts from paper prototype to playable build.",
    ]),
    ("Lead Game Designer", "Ghost Interactive", "Jul 2024 – Present", [
        "Own game vision and design documentation for Project Crack Platoon and Protocol Zero.",
        "Balance and tune core mechanics, progression and encounter design.",
        "Coordinate internal and external teams on timelines and deliverables.",
    ]),
    ("Game Designer", "RiseUp Labs", "Sep 2023 – Jun 2024", [
        "Level design and game balancing across active production titles.",
        "Refined mechanics with the design team based on playtest feedback.",
    ]),
    ("Lead Level Designer", "Nightfall Interactive", "Mar 2023 – Feb 2024", [
        "Led level design and implementation; mentored the level design team.",
        "Set level design standards and used playtest data to refine levels and workflows.",
    ]),
    ("Level Designer", "Utopia (France)", "Sep 2021 – Mar 2022", [
        "Designed and balanced levels in Unity's Terrain Editor with the art and design teams.",
        "Implemented NPC behaviour, AI pathfinding and core gameplay mechanics in C#.",
    ]),
]
EARLIER = "Senior Game Developer, Lucid Labs (India), 2021 – 2022  ·  Junior Game Developer, MindFisher, 2020"

SITE = "https://www.tasifhe.grandfleet.studio"
PLAY = "https://play.google.com/store/apps/details?id="
URLS = {  # project -> (portfolio case study, store page or None)
    "Drive-Train": (SITE + "/work/drive-train", PLAY + "com.grandfleet.drivetrain"),
    "Parcel Jam": (SITE + "/work/parcel-jam", None),
    "Tap Arrow Flow": (SITE + "/work/tap-arrow-flow", None),
    "Drawnscape": (SITE + "/work/drawnscape", PLAY + "com.Grandfleet.Drawnscape"),
    "Project Crack Platoon": (SITE + "/work/pcp", None),
    "Protocol Zero": (SITE + "/work/protocol-zero", None),
}
COMPANY_URLS = {"GRANDFLEET": "https://grandfleet.studio"}

PROJECTS = [
    ("Drive-Train", "Released on Google Play", "Train-building survival: build a train, cross the wasteland, restore a rail shelter. Design & development."),
    ("Parcel Jam", "Coming soon · Solo", "Van-sort colour-match puzzle. Designed, coded and built all 150 levels alone (Unity 6, URP, LevelPlay)."),
    ("Tap Arrow Flow", "Coming soon", "3D arrow puzzle with 500+ levels: clear arrows in order to reveal the hidden model."),
    ("Drawnscape", "Released on Google Play", "Physics drawing puzzle. Level designer: progression, difficulty curve, onboarding."),
    ("Project Crack Platoon", "In development", "Stealth tactical shooter with Co-op and PvP missions. Lead game designer."),
    ("Protocol Zero", "In development", "Realism-driven post-apocalyptic survival game. Lead game designer."),
]

SKILLS = [
    ("Design", "Core & meta loops, economy & progression balancing, level design & pacing, puzzle design, "
               "onboarding, playtesting, game design documents, live-ops & monetisation"),
    ("Tools", "Unity 6 (C#), Unreal Engine 5, Shader Graph, VFX Graph, Unity LevelPlay & IAP, Figma, Git"),
    ("Programming", "C#, C++, Python; gameplay systems, procedural generation, AI pathfinding"),
]

EDUCATION = ("BSc in Computer Science & Engineering", "Shanto-Mariam University of Creative Technology, Dhaka", "2022 – 2026")

ACHIEVEMENTS = [
    "5th place, BUET Game Jam 2023",
    "ICPC Dhaka Regional 2023, onsite contestant",
    "Runner-up, Intra-Department Software Competition",
]

LANGUAGES = "Bengali (native), English (professional)"

# ---------------------------------------------------------------- DOCX
FONT = "Arial"
INK = RGBColor(0x1A, 0x1A, 0x1A)
MUTED = RGBColor(0x5F, 0x5F, 0x5A)
ACCENT = RGBColor(0x8A, 0x6A, 0x1E)  # print-safe version of the site gold
LINK = RGBColor(0x1F, 0x4E, 0x8C)  # muted blue, reads as a link on screen and in print

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Mm(210), Mm(297)
sec.left_margin = sec.right_margin = Mm(16)
sec.top_margin = sec.bottom_margin = Mm(14)
CONTENT_W = sec.page_width - sec.left_margin - sec.right_margin

normal = doc.styles["Normal"]
normal.font.name = FONT
normal.font.size = Pt(9.5)
normal.font.color.rgb = INK
normal.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
normal.paragraph_format.space_after = Pt(0)
normal.paragraph_format.line_spacing = 1.12


def para(space_before=0, space_after=0):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(space_after)
    return p


def run(p, text, size=None, bold=False, color=None, italic=False, spacing=None):
    r = p.add_run(text)
    r.font.name = FONT
    if size: r.font.size = Pt(size)
    r.bold = bold
    r.italic = italic
    if color is not None: r.font.color.rgb = color
    if spacing is not None:
        rpr = r._element.get_or_add_rPr()
        sp = OxmlElement("w:spacing"); sp.set(qn("w:val"), str(spacing)); rpr.append(sp)
    return r


def link(p, text, url, size=None, color=None, bold=False):
    """External hyperlink run. rPr children follow the OOXML schema order."""
    color = color if color is not None else LINK
    rel = p.part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    h = OxmlElement("w:hyperlink"); h.set(qn("r:id"), rel)
    r = OxmlElement("w:r"); rpr = OxmlElement("w:rPr")
    f = OxmlElement("w:rFonts"); f.set(qn("w:ascii"), FONT); f.set(qn("w:hAnsi"), FONT); rpr.append(f)
    if bold: rpr.append(OxmlElement("w:b"))
    c = OxmlElement("w:color"); c.set(qn("w:val"), str(color)); rpr.append(c)
    if size:
        z = OxmlElement("w:sz"); z.set(qn("w:val"), str(int(size * 2))); rpr.append(z)
    u = OxmlElement("w:u"); u.set(qn("w:val"), "single"); rpr.append(u)
    r.append(rpr)
    t = OxmlElement("w:t"); t.text = text; t.set(qn("xml:space"), "preserve"); r.append(t)
    h.append(r); p._p.append(h)


def bottom_rule(p, color="BDBAB2", sz=4):
    ppr = p._p.get_or_add_pPr()
    bdr = OxmlElement("w:pBdr"); b = OxmlElement("w:bottom")
    b.set(qn("w:val"), "single"); b.set(qn("w:sz"), str(sz)); b.set(qn("w:space"), "3"); b.set(qn("w:color"), color)
    bdr.append(b); ppr.append(bdr)


def heading(text):
    p = para(10, 4)
    run(p, text.upper(), size=8.5, bold=True, color=ACCENT, spacing=30)
    bottom_rule(p)


def right_tab(p):
    p.paragraph_format.tab_stops.add_tab_stop(CONTENT_W, WD_TAB_ALIGNMENT.RIGHT)


def bullet(text):
    p = para(0, 1)
    pf = p.paragraph_format
    pf.left_indent = Mm(4.2); pf.first_line_indent = Mm(-3.2)
    run(p, "–  ", color=MUTED)
    run(p, text)


# Header
p = para(0, 1); run(p, NAME, size=22, bold=True)
p = para(0, 4); run(p, TITLE, size=11, color=MUTED)
p = para(0, 1)
for i, (t, u) in enumerate(CONTACT):
    if i: run(p, "   ·   ", size=9, color=MUTED)
    link(p, t, u, 9) if u else run(p, t, size=9, color=MUTED)
p = para(0, 0)
for i, (t, u) in enumerate(LINKS):
    if i: run(p, "   ·   ", size=9, color=MUTED)
    link(p, t, u, 9)

heading("Profile")
p = para(0, 0); run(p, SUMMARY)

heading("Experience")
for i, (role, company, dates, bullets) in enumerate(EXPERIENCE):
    p = para(6 if i else 0, 1); right_tab(p)
    run(p, role, bold=True, size=10); run(p, "  ·  ", size=10)
    link(p, company, COMPANY_URLS[company], 10) if company in COMPANY_URLS else run(p, company, size=10)
    run(p, "\t" + dates, size=9, color=MUTED)
    for b in bullets: bullet(b)
p = para(6, 0)
run(p, "Earlier roles: ", bold=True, size=9, color=MUTED); run(p, EARLIER, size=9, color=MUTED)

heading("Selected Projects")
for name, status, desc in PROJECTS:
    page, store = URLS[name]
    p = para(0, 3)
    link(p, name, page, bold=True); run(p, "  ·  ", size=8.5, color=MUTED)
    link(p, status, store, 8.5) if store else run(p, status, size=8.5, color=MUTED)
    run(p, "  ·  ", size=8.5, color=MUTED); run(p, desc)

heading("Skills")
for label, val in SKILLS:
    p = para(0, 2)
    p.paragraph_format.left_indent = Mm(26); p.paragraph_format.first_line_indent = Mm(-26)
    p.paragraph_format.tab_stops.add_tab_stop(Mm(26))
    run(p, label, bold=True); run(p, "\t" + val)

heading("Education")
p = para(0, 0); right_tab(p)
run(p, EDUCATION[0], bold=True); run(p, "\t" + EDUCATION[2], size=9, color=MUTED)
p = para(0, 0); run(p, EDUCATION[1], color=MUTED)

heading("Achievements")
for a in ACHIEVEMENTS: bullet(a)

heading("Languages")
p = para(0, 0); run(p, LANGUAGES)

doc.core_properties.author = NAME
doc.core_properties.title = f"{NAME} — CV"
doc.save(OUT_DOCX)

# ---------------------------------------------------------------- HTML (print to PDF)
e = html.escape
H = []
H.append(f'<header><h1>{e(NAME)}</h1><p class="title">{e(TITLE)}</p>')
for row in (CONTACT, LINKS):
    H.append('<p class="contact">' + '<span class="sep">·</span>'.join(
        f'<a href="{e(u)}">{e(t)}</a>' if u else e(t) for t, u in row) + '</p>')
H.append('</header>')
H.append(f'<h2>Profile</h2><p>{e(SUMMARY)}</p>')
H.append('<h2>Experience</h2>')
for role, company, dates, bullets in EXPERIENCE:
    H.append(f'<div class="job"><div class="row"><span><b>{e(role)}</b> · {(f'<a href="{e(COMPANY_URLS[company])}">{e(company)}</a>' if company in COMPANY_URLS else e(company))}</span><span class="date">{e(dates)}</span></div><ul>'
             + ''.join(f'<li>{e(b)}</li>' for b in bullets) + '</ul></div>')
H.append(f'<p class="earlier"><b>Earlier roles:</b> {e(EARLIER)}</p>')
H.append('<h2>Selected Projects</h2><div class="projects">')
for name, status, desc in PROJECTS:
    page, store = URLS[name]
    st = f'<a href="{e(store)}">{e(status)}</a>' if store else e(status)
    H.append(f'<div class="proj"><div class="row"><b><a href="{e(page)}">{e(name)}</a></b><span class="date">{st}</span></div><p>{e(desc)}</p></div>')
H.append('</div><h2>Skills</h2><dl>')
for label, val in SKILLS:
    H.append(f'<dt>{e(label)}</dt><dd>{e(val)}</dd>')
H.append('</dl><div class="cols"><div><h2>Education</h2>')
H.append(f'<p><b>{e(EDUCATION[0])}</b></p><p class="muted">{e(EDUCATION[1])}<br>{e(EDUCATION[2])}</p></div>')
H.append('<div><h2>Achievements</h2><ul>' + ''.join(f'<li>{e(a)}</li>' for a in ACHIEVEMENTS) + '</ul></div>')
H.append(f'<div><h2>Languages</h2><p>{e(LANGUAGES)}</p></div></div>')

CSS = """
@page { size: A4; margin: 11mm 15mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Arial, Helvetica, sans-serif; font-size: 9pt; line-height: 1.36; color: #1a1a1a; }
a { color: #1f4e8c; text-decoration: underline; text-decoration-thickness: .5pt; text-underline-offset: 1.5pt; }
h1 { font-size: 22pt; letter-spacing: -0.01em; line-height: 1.1; }
.title { font-size: 11pt; color: #5f5f5a; margin: 2px 0 7px; }
.contact { font-size: 8.8pt; color: #5f5f5a; }
.sep { margin: 0 8px; color: #a5a29a; }
h2 { font-size: 8.3pt; letter-spacing: .16em; text-transform: uppercase; color: #8a6a1e;
     border-bottom: .6pt solid #bdbab2; padding-bottom: 3px; margin: 11px 0 5px; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.date { font-size: 8.6pt; color: #5f5f5a; white-space: nowrap; }
.job { margin-bottom: 5px; break-inside: avoid; }
.job .row { font-size: 9.8pt; }
ul { list-style: none; }
li { padding-left: 12px; position: relative; margin-top: 1px; }
li::before { content: "–"; position: absolute; left: 0; color: #8f8d86; }
.earlier { font-size: 8.6pt; color: #5f5f5a; margin-top: 4px; }
.projects { display: grid; grid-template-columns: 1fr 1fr; column-gap: 22px; row-gap: 6px; }
.proj p { margin-top: 1px; }
dl { display: grid; grid-template-columns: 90px 1fr; row-gap: 3px; }
dt { font-weight: bold; }
.muted { color: #5f5f5a; }
.cols { display: grid; grid-template-columns: 1.15fr 1.15fr .7fr; gap: 20px; }
"""
with open(OUT_HTML, "w", encoding="utf-8") as f:
    f.write(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{e(NAME)} — CV</title>'
            f'<style>{CSS}</style></head><body>{"".join(H)}</body></html>')
print("ok")
