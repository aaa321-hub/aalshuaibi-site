#!/usr/bin/env python3
"""Build the one-page CV published at aalshuaibi.com/AlShuaibi_CV.pdf.

Edit the text below, then run: python3 tools/make-cv.py
Rules (from Abdullah): never use the word "metrology"; no KFUPM, no faculty titles, no DARPA;
Meta is "Optical and Process Engineer" (never contract/FTE); Intel is "Experienced Module Engineer"
with "thin film process"; keep everything NDA-safe; must stay on one page.
"""
import os
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether
from pypdf import PdfReader

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'AlShuaibi_CV.pdf')
TEAL = HexColor('#0A6E69')

NAME = ParagraphStyle('n', fontName='Helvetica-Bold', fontSize=16, leading=19)
SUB = ParagraphStyle('s', fontName='Helvetica', fontSize=9, leading=11.5)
SEC = ParagraphStyle('h', fontName='Helvetica-Bold', fontSize=10, leading=12, textColor=TEAL, spaceBefore=7, spaceAfter=2.5)
B = ParagraphStyle('b', fontName='Helvetica', fontSize=8.8, leading=11)
ROLE = ParagraphStyle('r', fontName='Helvetica-Bold', fontSize=8.8, leading=11, spaceBefore=3.5)
BL = ParagraphStyle('bl', parent=B, leftIndent=9, bulletIndent=1)

def bl(t): return Paragraph(t, BL, bulletText='\u2022')
def role(t): return Paragraph(t, ROLE)

story = [
    Paragraph('ABDULLAH ALSHUAIBI, PH.D., SMIEEE', NAME),
    Paragraph('Materials Scientist | Thin Film Process Engineer | Ph.D. Materials Science (Cornell), M.S. ECE (KAUST)', SUB),
    Paragraph('abalshuaibi@gmail.com | (607) 279-7638 | linkedin.com/in/abdullah-alshuaibi | aalshuaibi.com', SUB),

    Paragraph('SUMMARY', SEC),
    Paragraph('Scientist and engineer working where materials, optics, and hardware meet, from thin film process engineering at Intel '
              'and AR optics at Meta Reality Labs and Magic Leap to interface science at Cornell. Develops process, characterization, and '
              'automation tools, from cleanroom fabrication to Python data pipelines. Founder of research-based ventures in carbon storage '
              'and PFAS removal, and Chair of the IEEE Ithaca Section.', B),

    Paragraph('CORE SKILLS', SEC),
    Paragraph('<b>Software and data:</b> Python (pandas, SciPy), MATLAB, JMP, analysis pipelines, dashboards, instrument automation, Linux', B),
    Paragraph('<b>Characterization:</b> optical and dimensional measurement, ellipsometry, thin-film thickness and refractive index, confocal and '
              'interferometric profilometry (Keyence), XPS, XRD, FTIR, SEM, TEM, AFM, contact angle, interfacial tension, LUMiSizer, '
              'impedance and dielectric spectroscopy', B),
    Paragraph('<b>Process and quality:</b> cleanroom lithography, etch, and deposition (including ALD), Gage R&amp;R/MSA, SPC, Cpk, DOE, '
              'DMAIC, root-cause analysis, SOPs and test methods, Lean Six Sigma Green Belt', B),
    Paragraph('<b>Simulation and optical design:</b> COMSOL, Zemax OpticStudio, CODE V, VirtualLab, custom finite element scripts', B),

    Paragraph('EXPERIENCE', SEC),
    role('Experienced Module Engineer | Intel, Chandler, AZ | 2026 to present'),
    bl('Thin film process engineering for semiconductor technology development.'),
    role('Optical and Process Engineer | Meta Reality Labs, Redmond, WA | 2026'),
    bl('Owned optical and process characterization for AR waveguide builds, from surface and thin-film measurements to optical performance.'),
    bl('Ran cross-operator Gage R&amp;R studies and aligned operators on one measurement and processing convention.'),
    bl('Built Python pipelines that batch-process 3D surface scans into standard metrics, replacing manual per-scan analysis.'),
    role('Optical Process Engineer | Magic Leap, Plantation, FL | 2023'),
    bl('Led Gage R&amp;R qualification for more than 15 tools on the eyepiece production line.'),
    bl('Designed a long-term stability program with control charts and dashboards to catch process drift early.'),
    role('Postdoctoral Research Fellow | Cornell University, Ithaca, NY | June 2024 to May 2026'),
    bl('Characterized coatings and emulsions with DryFiber, a Cornell-licensed startup developing fluorine-free water and oil repellents.'),
    bl('Two invention disclosures at Cornell, in carbon storage and PFAS removal from water.'),
    role('Graduate Researcher | Cornell University, Ithaca, NY | 2018 to 2024'),
    bl('Developed a method that combines dielectric spectroscopy with Hansen affinity parameters to read pore connectivity and '
       'surface chemistry in porous materials (<i>Energy &amp; Fuels</i>, 2025, first author).'),
    bl('Worked on polymer-brush nanoparticles that structure emulsions, from bijels to strong Pickering emulsions (<i>Polymer</i>, 2025).'),
    role('Graduate Researcher Intern, Materials R&amp;D | Virgin Hyperloop One, Los Angeles, CA | 2018'),
    bl('Tested candidate materials for the hyperloop system, including vacuum and outgassing behavior, on a fast-moving team '
       'building a new mode of transport.'),
    Paragraph('<b>Earlier roles:</b> Saudi Aramco internships (2011 to 2013); Engineer II, SABIC, Jubail (2014); Researcher, Saudi Aramco '
              'R&amp;D Center (2017); Business Analyst, Horv\u00e1th &amp; Partners (2017 to 2018).', B),

    Paragraph('VENTURES', SEC),
    Paragraph('<b>NanoCapture Technologies</b> (technical founder): nanoparticles for safer, more predictable CO<sub>2</sub> storage; customer discovery '
              'through six I-Corps programs (NSF and NASA). <b>AquaPurge</b> (founder and inventor): low-energy PFAS removal from water. '
              '<b>EnergeTech</b> (team venture; technical lead, materials): porous carbons for energy storage, Cornell Green Technology '
              'Innovation Fellowship.', B),

    Paragraph('EDUCATION', SEC),
    Paragraph('Ph.D. and M.S., Materials Science and Engineering, Cornell University (2024, 2022)', B),
    Paragraph('M.S., Electrical and Computer Engineering, KAUST (2016)', B),
    Paragraph('B.S., Electrical and Electronics Engineering, King Faisal University (2014)', B),

    Paragraph('PUBLICATIONS, TEACHING AND LEADERSHIP', SEC),
    Paragraph('8 journal articles, 5 conference papers, 4 book chapters, 1 preprint; 30+ publications and talks across materials, energy, '
              'control systems, and hardware security. Full list: aalshuaibi.com', B),
    Paragraph('Visiting Lecturer, Cornell Engineering: ENGR 5910 (Fall 2025) and ENGR 5920 (Spring 2026), about 30 students.', B),
    Paragraph('Chair, IEEE Ithaca Section (2025 to 2027). ACS Bridge Fellow (2025). Cornell NextGen Professors Fellow (2024).', B),
]

SimpleDocTemplate(OUT, pagesize=letter, leftMargin=0.6 * inch, rightMargin=0.6 * inch, topMargin=0.5 * inch, bottomMargin=0.45 * inch,
                  title='Abdullah AlShuaibi CV', author='Abdullah AlShuaibi', subject='Curriculum vitae',
                  keywords='materials science, thin film process, optics, semiconductors, Cornell').build(story)
n = len(PdfReader(OUT).pages)
print('wrote', OUT, 'pages:', n)
if n != 1: raise SystemExit('CV must be one page')
