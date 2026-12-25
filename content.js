/*
  CONTENT FILE. Everything that changes often lives here.
  To add something, copy a line, change the words, keep the commas and quotes.
  To remove something, delete its line.

  numbers   : [big number, label]                      (Home, 8 tiles)
  bridges   : [title, sentence]                        (Home, "edge of fields")
  news      : [year, title, sentence, photo file or "", link or ""]
              a news item with a photo also appears in the Home slider
  projects  : [title, sentence, tags, filter: Software | Materials | Ventures | Security]
  pubs      : [year, title, link or "", venue]         (four groups)
  places    : [id, city, years, name, sentence]  (Home map; the id must match tools/places.json,
              then run node tools/build-map.mjs to place the dot)
  tables    : rows for Work (earlier), Research (talks), Leadership (roles),
              Teaching (courses), Honors (awards)
  Photos go in the img folder; use only the file name here.
*/
window.SITE = {
  "scholar": {"cites": 49, "h": 4, "i10": 2, "asof": "2026-12"},
  "numbers": [
    ["25+", "publications and conference talks"],
    ["4", "degrees, from electrical engineering to materials science"],
    ["2", "inventions disclosed at Cornell"],
    ["3", "ventures built from research"],
    ["30+", "students mentored"],
    ["10", "awards and fellowships"],
    ["15", "years building IEEE communities"],
    ["6", "I-Corps programs, with NSF and NASA"]
  ],
  "bridges": [
    ["Electrical engineering → materials science", "I took dielectric spectroscopy, an electrical technique, and used it to read the chemistry hidden inside porous rock and carbon."],
    ["Materials science → AR hardware", "I brought surface and interface science to the waveguides inside augmented reality glasses, then wrote the software that analyzes them."],
    ["Lab → market", "I turned interface research into two invention disclosures and ventures in carbon storage and PFAS removal, shaped by real customer discovery."],
    ["Hardware → security", "From cryptography on FPGA chips to zero trust for 6G and IoT networks, I connect circuits to the systems they protect."]
  ],
  "news": [
    ["2027", "New book chapter on the darknet ecosystem", "A chapter in Demystifying the Darknet on how extremist and illegal content spreads, and what that means for defenders.", "", "https://doi.org/10.4018/979-8-3373-9755-9.ch008"],
    ["2026", "Joined Intel", "Started as an Experienced Module Engineer in thin film process in Chandler, Arizona.", "joined-intel.webp", ""],
    ["2026", "Pitching NanoCapture Technologies", "Nanoparticles for safer, more predictable carbon storage.", "pitch-co2-storage.webp", "nanocapture/"],
    ["2026", "At IEEE headquarters", "Treasurer training for IEEE section leaders, representing the Ithaca Section.", "ieee-headquarters.webp", ""],
    ["2025", "Elevated to IEEE Senior Member", "Fourteen years after founding a student branch, a milestone I am proud of.", "ieee-senior-member-plaque.webp", ""],
    ["2025", "Chair of the IEEE Ithaca Section", "Leading programs for engineers and students across the Ithaca area, 2025 to 2027.", "ieee-ithaca-banner.webp", ""],
    ["2025", "Speaking at ICTIS 2025 in New York", "Securing serverless computing platforms: detection and response to emerging threats.", "ictis-2025-talk-1.webp", ""],
    ["2025", "With IEEE volunteers and section leaders", "Meeting the people who keep IEEE sections running.", "ieee-event-group.webp", ""],
    ["2025", "First-author paper in Energy & Fuels", "Two bench techniques, one clearer picture of what happens inside a porous solid. The core of my Ph.D.", "", "https://doi.org/10.1021/acs.energyfuels.5c02258"],
    ["2025", "Named an ACS Bridge Fellow", "Recognized by the American Chemical Society's Bridge program.", "", ""],
    ["2025", "Four IEEE conference papers on IoT and 6G security", "A year of collaboration on zero trust, blockchain protocols, and security education.", "", ""],
    ["2024", "Ph.D. from Cornell", "Hooded as a Doctor of Philosophy in Materials Science and Engineering.", "hooding-handshake.webp", ""],
    ["2024", "Talk at the ACS Spring Meeting", "In New Orleans, I presented how dielectric spectroscopy and Hansen parameters reveal the hydrophilicity of porous media, and chaired a session.", "acs-2024-podium.webp", ""],
    ["2024", "Talk and three chaired sessions at the APS March Meeting", "Influence of temperature and wettability on the dielectric response of calcite.", "", "https://meetings-archive.aps.org/mar/2024/z20/5"],
    ["2024", "ECS PRiME in Honolulu and the 245th ECS Meeting in San Francisco", "Dielectric spectroscopy of fluid and rock interactions for enhanced oil recovery.", "", ""],
    ["2024", "Colman Inclusive Leadership Program", "Completed Cornell's leadership program for graduate students and postdocs.", "colman-certificate.webp", ""],
    ["2024", "Cornell NextGen Professors Fellow", "Selected by the Cornell Graduate School.", "", ""],
    ["2024", "Invited to the ARPA-E Energy Innovation Summit", "Selected for the Student Program in Dallas.", "", ""],
    ["2024", "Lean Six Sigma Green Belt", "Certified, alongside JMP statistical thinking for industrial problem solving.", "", ""],
    ["2023", "Green Technology Innovation Fellows Showcase", "Pitching a porous carbon venture at Cornell.", "pitch-stage.webp", ""],
    ["2023", "A summer in the Magic Leap eyepiece factory", "Qualified more than 15 production line tools and built a long-term stability program.", "", ""],
    ["2023", "Talk at the MRS Fall Meeting in Boston", "Effect of pore size on the surface properties of porous solids.", "", ""],
    ["Cornell", "Explaining the research", "Walking a visitor through my poster at a Cornell research session.", "poster-session-cornell.webp", ""],
    ["2021", "Diversity Programs in Engineering Award", "GE Dare to Lead in the Future of Energy, with Cornell.", "", ""],
    ["2019", "Cornell Hilton Hospitality Hackathon award", "A winning team entry at the Cornell hackathon.", "", ""],
    ["2018", "At the Virgin Hyperloop One DevLoop", "During my materials engineering internship, I traveled from headquarters in Los Angeles to the DevLoop test site in the Nevada desert, outside Las Vegas.", "", ""],
    ["Ithaca", "Volunteering in the community", "Stocking shelves with the Ithaca Kitchen Cupboard and the Salvation Army.", "kitchen-cupboard-volunteering.webp", ""]
  ],
  "projects": [
    ["Surface analysis pipeline", "Python tools that turn raw 3D surface scans into standard surface metrics automatically, replacing manual per-scan analysis.", "Python · Automation", "Software"],
    ["Tool qualification dashboard", "An interactive dashboard for tracking tool qualification and drift across a production line, adopted by the process engineering team.", "Data · Quality", "Software"],
    ["A new way to read porous materials", "A method that combines dielectric spectroscopy with Hansen affinity parameters to reveal pore connectivity and surface chemistry. The core of my Ph.D.", "Materials · Method", "Materials"],
    ["Nanoparticles for carbon storage", "The science behind NanoCapture Technologies: particles that wrap CO2 droplets so stored carbon moves less underground.", "Invention · Climate", "Ventures"],
    ["AquaPurge: PFAS removal from water", "A low-energy route to pull \"forever chemicals\" out of water with nanoparticles that jam at a liquid interface.", "Invention · Water", "Ventures"],
    ["NSF and NASA I-Corps customer discovery", "Six I-Corps customer discovery programs supported by NSF and NASA, including NASA I-Corps Small Spacecraft in Salt Lake City, NSF AgCorps in Anaheim, and NSF I-Corps at the 2026 ARPA-E Energy Innovation Summit.", "Entrepreneurship", "Ventures"],
    ["Liquid-gate transistors", "Silicon devices where a liquid replaces the solid gate, built and tested in the KAUST cleanroom.", "Devices · Nanofab", "Materials"],
    ["RSA cryptosystem on an FPGA", "A hardware implementation of RSA encryption from scalable modules. My undergraduate research project and first publication.", "FPGA · Security", "Security"],
    ["Nanoparticle photoresists", "A study of how particle size changes photopatterning in hybrid inorganic-organic resists.", "Lithography", "Materials"],
    ["Perovskite-graphene solar cell", "A design concept for an inkjet-printed hybrid solar cell with improved stability.", "Energy", "Materials"],
    ["Zero trust for 6G and IoT", "A run of IEEE papers on survivability, blockchain protocols, and secure data aggregation for connected systems.", "Security · Networks", "Security"],
    ["Graduate consulting", "Client projects with the Cornell Graduate Consulting Club, which I later led as President.", "Consulting", "Leadership"]
  ],
  "pubs": {
    "journals": [
      ["2026", "A Novel Fuzzy Supervisor for Online Weight Synthesis in Hybrid Parallel Control of DFIG-Based Wind Energy Conversion Systems", "https://doi.org/10.1038/s41598-026-66396-2", "Scientific Reports"],
      ["2025", "Combining Dielectric Spectroscopy and Hansen Affinity Parameters to Probe the Microstructure and Surface Chemistry of Porous Media", "https://doi.org/10.1021/acs.energyfuels.5c02258", "Energy &amp; Fuels 39 (31). First author."],
      ["2025", "Structuring Emulsions with Polymer Brush Functionalized Nanoparticles: From Bijels to Strong Pickering Emulsions", "https://doi.org/10.1016/j.polymer.2025.128699", "Polymer 333"],
      ["2025", "The Bioenergy Potential of Date Palm Branch/Waste Through Reaction Modeling, Thermokinetic Data, Machine Learning KNN Analysis, and Techno-Economic Assessments (TEA)", "https://doi.org/10.3390/polym17233182", "Polymers 17 (23)"],
      ["2019", "Performance Analysis of 128-bit Modular Inverse Based Extended Euclidean Using Altera FPGA Kit", "https://doi.org/10.1016/j.procs.2019.11.050", "Procedia Computer Science 160"],
      ["2019", "Cost Effective FPGA Implementation of Right-to-Left Modular Exponentiation with NAF-Representation", "https://doi.org/10.1016/j.procs.2019.11.049", "Procedia Computer Science 160"],
      ["2018", "Frequency Analysis of 32-bit Modular Divider Based on Extended GCD Algorithm for Different FPGA Chips", "https://doi.org/10.24297/ijct.v17i1.6992", "International Journal of Computers &amp; Technology 17 (1)"],
      ["2014", "Efficient FPGA Implementation of RSA Coprocessor Using Scalable Modules", "https://doi.org/10.1016/j.procs.2014.07.092", "Procedia Computer Science 34"]
    ],
    "conferences": [
      ["2025", "Zero Trust 6G: Survivability Optimization with Stochastic Attack Modeling", "https://doi.org/10.1109/MILCOM64451.2025.11310450", "IEEE MILCOM 2025"],
      ["2025", "Gamification in Cybersecurity Education: Insights, Challenges, and Emerging Solutions", "https://doi.org/10.1109/UEMCON67449.2025.11267733", "IEEE UEMCON 2025"],
      ["2025", "Fortifying IoT Networks Through Effective Secure Data Aggregation Mechanisms", "https://doi.org/10.1109/SWC65939.2025.00202", "IEEE Smart World Congress 2025"],
      ["2025", "Securing Distributed IoT Systems: Blockchain-Based Protocol with Integrated Intrusion Response", "https://doi.org/10.1109/MASS66014.2025.00114", "IEEE MASS 2025"],
      ["2025", "Securing Serverless Computing Platforms: Advanced Detection and Response to Emerging Security Threats", "https://doi.org/10.1007/978-981-95-1365-9_12", "ICTIS 2025, New York"]
    ],
    "chapters": [
      ["2027", "Extremist and Illegal Content Dissemination in the Darknet Ecosystem", "https://doi.org/10.4018/979-8-3373-9755-9.ch008", "Demystifying the Darknet, IGI Global"],
      ["2026", "Introduction to AI in Cybersecurity and Regulatory Challenges", "https://doi.org/10.1201/9781003650706-1", "AI for Cybersecurity, CRC Press"],
      ["2025", "Critical Infrastructure Protection", "https://www.routledge.com/Intelligent-and-Secure-Solutions-for-Digital-Transformation/Al-Haija-Maleh-Odeh/p/book/9781041012719", "Intelligent and Secure Solutions for Digital Transformation"],
      ["2015", "Implementing Variable Length Pseudo Random Number Generator (PRNG) with Fixed High Frequency (1.44 GHz) via Virtex-7 FPGA Family", "https://doi.org/10.1201/b18660-26", "Network Security and Communication Engineering, CRC Press"]
    ],
    "preprints": [
      ["2026", "Mechanical and Structural Evolution of Drill Bit Metal Under Compressive Load in Smart Mining Systems", "https://www.preprints.org/manuscript/202610.2981", "Preprints"]
    ],
    "dissertation": [
      ["2024", "Probing the Microstructure and Surface Chemistry of Porous Media Using Dielectric Spectroscopy and Hansen Affinity Parameters", "https://ecommons.cornell.edu/entities/publication/e386e642-a0db-43f0-bd19-45c2fc5c8381", "Ph.D. dissertation, Cornell University"]
    ]
  },
  "tables": {
    "earlier": [
      ["2017 to 2018", "Business Analyst, management consulting", "Horváth &amp; Partners, Riyadh"],
      ["2017", "Researcher, advanced sensors: laser detection of bacteria in wells", "Saudi Aramco Research and Development Center"],
      ["2014", "Engineer II, process engineering", "SABIC, Saudi Arabia"],
      ["2011 to 2013", "Summer internships: pilot plant engineering, power operations, field maintenance", "Saudi Aramco"]
    ],
    "talks": [
      ["2025", "Securing Serverless Computing Platforms: Advanced Detection and Response to Emerging Security Threats", "ICTIS 2025, New York"],
      ["2024", "<a href=\"https://meetings-archive.aps.org/mar/2024/z20/5\">Influence of Temperature and Wettability on Dielectric Response of Calcite</a>", "APS March Meeting, Minneapolis"],
      ["2024", "Determining the Hydrophilicity of Porous Media Using Dielectric Spectroscopy and Hansen Solubility Parameters", "ACS Spring Meeting, New Orleans"],
      ["2024", "Dielectric Spectroscopy Investigation on Fluids/Rock Interactions for Enhanced Oil Recovery", "ECS PRiME 2024, Honolulu"],
      ["2024", "Dielectric Spectroscopy Investigation on Fluids/Rock Interactions for Enhanced Oil Recovery", "245th ECS Meeting, San Francisco (poster)"],
      ["2023", "Effect of Pore Size on Surface Properties of Porous Solids", "MRS Fall Meeting, Boston"],
      ["2020", "Probing the Structure of Oil-Water Mixtures in Porous Media Using Dielectric Spectroscopy", "MRS Fall Meeting"]
    ],
    "roles": [
      ["2026 to 2028", "Program Committee Member, Forum on Diversity and Inclusion", "American Physical Society"],
      ["2025 to 2027", "Section Chair", "IEEE Ithaca Section"],
      ["2024 to 2025", "President (Associate, 2023 to 2024)", "Cornell Graduate Consulting Club"],
      ["2024", "Session Chair, three sessions", "APS March Meeting, Minneapolis"],
      ["2024", "Session Chair", "ACS Spring Meeting, New Orleans"],
      ["2023", "Symposium Assistant, three sessions", "MRS Fall Meeting, Boston"],
      ["2019 to 2022", "Vice President", "Cornell Saudi Club"],
      ["2019", "Symposium Assistant, four sessions; Materials Voice advocate for research funding", "MRS Fall Meeting, Boston"],
      ["2017 to 2018", "Executive Committee Chair", "KAUST Alumni Chapter"],
      ["2015 to 2016", "Chair, International Business Relations Committee", "KAUST Graduate Student Council"],
      ["2014 to 2016", "Chapter Secretary", "Society of Petroleum Engineers, KAUST"],
      ["2013 to 2014", "Chair, Student Advisory Board", "King Faisal University"],
      ["2011 to 2014", "Founder and Chair", "IEEE Student Branch, King Faisal University"]
    ],
    "courses": [
      ["Spring 2026", "ENGR 5920: Innovation Collaborative", "Visiting Lecturer, Cornell Engineering", "30"],
      ["Fall 2025", "ENGR 5910: Innovation Collaborative", "Visiting Lecturer, Cornell Engineering", "30"],
      ["Fall 2023", "STSCI 5954: Project Development and Professional Communication", "Teaching Assistant, Cornell Statistics and Data Science", "70"]
    ],
    "awards": [
      ["2025", "ACS Bridge Fellow", "American Chemical Society"],
      ["2025", "Senior Member", "IEEE"],
      ["2024", "NextGen Professors Fellow", "Cornell Graduate School"],
      ["2024", "Colman Inclusive Leadership Program", "Cornell University"],
      ["2024", "Energy Innovation Summit Student Program, invited participant", "ARPA-E"],
      ["2024", "Wiki Scientist Course, full scholarship", "American Physical Society"],
      ["2023", "Green Technology Innovation Fellow", "Cornell SC Johnson College of Business"],
      ["2021", "Diversity Programs in Engineering Award", "Cornell and General Electric"],
      ["2019", "Hospitality Hackathon award", "Cornell University"],
      ["2018", "Technology Innovation and Entrepreneurship Program", "USC Viterbi School of Engineering"]
    ]
  },
  "notes": [
    ["December 2026", "reading-porous-materials", "Reading a porous material from the outside", "How two simple measurements, combined, reveal pore connectivity and surface chemistry.", ["How a liquid wets and moves through a porous solid controls batteries, fuel cells, and underground storage. Yet it is hard to see directly: you usually have to cut a sample open or image it with expensive tools.", "In my <em>Energy &amp; Fuels</em> paper, I combined two measurements that are each simple on their own. Dielectric spectroscopy applies an alternating electric field across the sample, and the shape of the response across frequency reflects how water is organized and connected inside the pores. Hansen affinity parameters come from testing a surface against a panel of liquids, which places it in a three-dimensional map that separates water-loving surfaces from oil-loving ones.", "Together they give a practical readout of pore connectivity and surface chemistry from the outside of the sample, which matters for anything that depends on how liquids move through porous media, from electrodes to carbon storage reservoirs.", "You can try a simplified version of the idea in the <a href=\"#research\">interactive demo on the Research page</a>, or <a href=\"https://doi.org/10.1021/acs.energyfuels.5c02258\">read the full paper</a>."]],
    ["December 2026", "icorps-lessons", "What customer discovery taught me", "Lessons from I-Corps programs supported by NSF and NASA.", ["Across six I-Corps programs supported by NSF and NASA, including NASA Small Spacecraft in Salt Lake City, AgCorps in Anaheim, and the regional course at the 2026 ARPA-E Energy Innovation Summit, I spoke with storage developers, service labs, and regulators about new ways to store carbon and clean water.", "The first lesson: test your assumptions with customers before building more. A focused pilot, scoped around a decision someone actually has to make, is worth more than an open-ended demonstration.", "The second: the barriers to deploying new climate technology are often institutional and financial, not only technical. Developers, regulators, investors, and insurers each need evidence in their own terms.", "Those lessons shape how my ventures, <a href=\"nanocapture/\">NanoCapture Technologies</a> and <a href=\"aquapurge/\">AquaPurge</a>, frame their pilot studies."]]
  ],
  "places": [
    ["kfu", "Al-Ahsa, Saudi Arabia", "2014", "King Faisal University", "B.S. in Electrical and Electronics Engineering. Founded and chaired the IEEE student branch."],
    ["aramco", "Dhahran, Saudi Arabia", "2011 to 2013, 2017", "Saudi Aramco", "Summer internships in pilot plant engineering, power operations, and field maintenance, then research on laser detection of bacteria in wells at the Research and Development Center."],
    ["sabic", "Jubail, Saudi Arabia", "2014", "SABIC", "Engineer II in process engineering."],
    ["kaust", "Thuwal, Saudi Arabia", "2016", "KAUST", "M.S. in Electrical and Computer Engineering, with cleanroom device fabrication."],
    ["horvath", "Riyadh, Saudi Arabia", "2017 to 2018", "Horv\u00e1th & Partners", "Business analyst in management consulting."],
    ["la", "Los Angeles, California", "2018", "Virgin Hyperloop One", "Materials R&D, with trips to the DevLoop test site in the Nevada desert. Also the USC Viterbi Technology Innovation and Entrepreneurship Program, and later NSF AgCorps in nearby Anaheim."],
    ["cornell", "Ithaca, New York", "2018 to 2026", "Cornell University", "M.S. and Ph.D. in Materials Science and Engineering, then postdoctoral fellow and Visiting Lecturer. Chair of the IEEE Ithaca Section."],
    ["magicleap", "Plantation, Florida", "2023", "Magic Leap", "Optical Process Engineer on the eyepiece factory line."],
    ["meta", "Redmond, Washington", "2026", "Meta Reality Labs", "Optical and Process Engineer for AR waveguide eyepieces."],
    ["intel", "Chandler, Arizona", "2026 to now", "Intel", "Experienced Module Engineer in thin film process."],
    ["sandiego", "San Diego, California", "2026", "ARPA-E Energy Innovation Summit", "NSF I-Corps program at the summit."],
    ["nyc", "New York, New York", "2025", "ICTIS 2025", "Talk on securing serverless computing platforms."],
    ["saltlake", "Salt Lake City, Utah", "2025", "NASA I-Corps Small Spacecraft", "Customer discovery for a venture built on Cornell research."],
    ["minneapolis", "Minneapolis, Minnesota", "2024", "APS March Meeting", "Talk on temperature, wettability, and the dielectric response of calcite. Chaired three sessions."],
    ["neworleans", "New Orleans, Louisiana", "2024", "ACS Spring Meeting", "Talk on reading hydrophilicity with dielectric spectroscopy and Hansen parameters. Chaired a session."],
    ["honolulu", "Honolulu, Hawaii", "2024", "ECS PRiME 2024", "Talk on fluid and rock interactions for enhanced oil recovery."],
    ["sanfrancisco", "San Francisco, California", "2024", "245th ECS Meeting", "Poster on fluid and rock interactions."],
    ["dallas", "Dallas, Texas", "2024", "ARPA-E Energy Innovation Summit", "Selected for the Student Program."],
    ["boston", "Boston, Massachusetts", "2019 and 2023", "MRS Fall Meeting", "Talk on pore size and the surface properties of porous solids in 2023. Symposium assistant both years."]
  ],
  "roles": {
    "process": {
      "name": "process engineering",
      "kicker": "Thin film process · Semiconductor fabrication · Ph.D., Cornell",
      "tagline": "I make processes measurable, stable, and repeatable.",
      "items": [
        ["Now", "Thin film process at Intel", "Experienced Module Engineer in thin film process engineering for semiconductor technology development.", "#work"],
        ["Production", "Qualified a production line", "At Magic Leap I led Gage R&R qualification for more than 15 tools and built a long-term stability program with control charts that catches drift before it reaches product.", "#work"],
        ["Fab and quality", "Cleanroom hands and SPC habits", "Lithography, etch, and deposition at KAUST and Cornell, plus SPC, Cpk, DMAIC, and a Lean Six Sigma Green Belt.", "#work"]
      ],
      "order": ["Materials", "Software", "Ventures", "Leadership", "Security"]
    },
    "optics": {
      "name": "optics and AR hardware",
      "kicker": "Optics and AR hardware · Optical and process engineer · Ph.D., Cornell",
      "tagline": "I build and characterize optical hardware, and write the software that reads it.",
      "items": [
        ["Meta Reality Labs", "AR waveguide characterization", "Owned optical and process characterization for AR waveguide builds, from surface and thin-film measurements to optical performance.", "#work"],
        ["Magic Leap", "Eyepiece factory line", "Qualified more than 15 production tools and built the GRR and stability dashboard the process engineering team adopted.", "#work"],
        ["Software", "Analysis that runs itself", "Python pipelines that batch-process 3D surface scans into standard metrics, with root-cause reports for optical design, process, and manufacturing teams.", "#projects"]
      ],
      "order": ["Software", "Materials", "Ventures", "Security", "Leadership"]
    },
    "materials": {
      "name": "materials R&D",
      "kicker": "Materials scientist · Interfaces and porous materials · Ph.D., Cornell",
      "tagline": "I study how materials behave at interfaces, and invent the methods that reveal it.",
      "items": [
        ["Method", "Reading porous materials from the outside", "Combined dielectric spectroscopy with Hansen affinity parameters to read pore connectivity and surface chemistry. First author, Energy & Fuels, 2025.", "#research"],
        ["Interfaces", "Nanoparticles that organize where liquids meet", "Polymer-brush nanoparticles that form structures from bijels to strong Pickering emulsions. Polymer, 2025.", "#research"],
        ["Lab to market", "Two inventions, two ventures", "Two Cornell invention disclosures, turned into NanoCapture Technologies and AquaPurge through six I-Corps programs.", "#ventures"]
      ],
      "order": ["Materials", "Ventures", "Software", "Security", "Leadership"]
    }
  },
  "cases": [
    ["method", "Cornell research · 2018 to 2024", "Reading porous materials from the outside",
     "A new way to see what liquids do inside porous solids, without cutting the sample.",
     [["The problem", "How a liquid wets and moves through a porous solid controls batteries, fuel cells, and underground storage. It is hard to observe directly: usually you have to cut the sample or image it with costly tools."],
      ["What I did", "I combined two measurements that are simple on their own. Dielectric spectroscopy shows how water is organized and connected inside the pores. Hansen affinity parameters show which liquids a surface welcomes. I sourced the samples, including calcite cores and crude oil from an industry partner lab, worked with the Cornell machine shop to make pellets that fit the sample holder, ran the measurements, and wrote the analysis."],
      ["The result", "A practical readout of pore connectivity and surface chemistry from outside the sample. It became the core of my Ph.D., a first-author paper in Energy & Fuels, and talks at ACS, APS, ECS, and MRS meetings."],
      ["My role", "Led the work end to end in the Giannelis Lab, from sample sourcing to publication."]],
     "https://doi.org/10.1021/acs.energyfuels.5c02258", "Read the paper"],
    ["line", "Magic Leap · 2023", "Qualifying a production line",
     "Making sure every tool on an eyepiece line measured the same way, and kept doing so.",
     [["The problem", "Process changes on a production line can only be trusted if every tool measures consistently, day after day."],
      ["What I did", "I led Gage R&R qualification for more than 15 tools on the eyepiece production line, designed a long-term stability program with control charts and KPI dashboards, and investigated failure modes with the tool engineers until root causes were closed."],
      ["The result", "Drift is caught before it reaches product, and the interactive GRR and stability dashboard I built was adopted by the process engineering team."],
      ["My role", "Optical Process Engineer, owning tool qualification and the stability program."]],
     "#work", "See the full role"],
    ["venture", "NanoCapture Technologies · 2025 to now", "From invention disclosure to customer discovery",
     "Taking a lab result about carbon storage to the people who would actually use it.",
     [["The problem", "Injected CO2 is buoyant and moves through underground formations, which makes storage projects harder to predict, monitor, and permit."],
      ["What I did", "I filed a Cornell invention disclosure in January 2025 for nanoparticles that assemble at the CO2 and brine interface to slow that movement. Then I tested the idea with storage developers, service labs, and regulators through I-Corps programs, including NASA Small Spacecraft in Salt Lake City, NSF AgCorps in Anaheim, and NSF I-Corps at the 2026 ARPA-E Energy Innovation Summit."],
      ["The result", "The biggest lesson: operators were not looking for a better additive. They wanted less uncertainty about where the CO2 goes. That reshaped the product into a pilot with clear acceptance metrics and a field plan."],
      ["My role", "Technical founder."]],
     "nanocapture/", "Visit the NanoCapture website"]
  ],
  "bios": [
    ["Short, about 50 words", "Abdullah AlShuaibi, Ph.D., is an Experienced Module Engineer working on thin film process at Intel. He earned his Ph.D. in Materials Science and Engineering at Cornell, where he developed a new way to read porous materials, and built optical hardware at Meta Reality Labs and Magic Leap. He chairs the IEEE Ithaca Section."],
    ["Medium, about 100 words", "Abdullah AlShuaibi, Ph.D., is a materials scientist and hardware engineer. He is an Experienced Module Engineer in thin film process at Intel in Chandler, Arizona. Before Intel, he owned optical and process characterization for augmented reality waveguides at Meta Reality Labs and qualified more than 15 production tools at Magic Leap. At Cornell, where he earned his Ph.D. in Materials Science and Engineering, he combined dielectric spectroscopy with Hansen affinity parameters to read the inside of porous materials, work published in Energy & Fuels. He is an IEEE Senior Member, chairs the IEEE Ithaca Section, and is an ACS Bridge Fellow."],
    ["Long, about 250 words", "Abdullah AlShuaibi, Ph.D., works where materials, optics, and hardware meet. He is an Experienced Module Engineer in thin film process engineering at Intel in Chandler, Arizona, supporting semiconductor technology development.\n\nBefore Intel, he was an Optical and Process Engineer at Meta Reality Labs, where he owned optical and process characterization for augmented reality waveguides and built Python pipelines that turn 3D surface scans into standard metrics. At Magic Leap he led the qualification of more than 15 production tools and built a long-term stability program for the eyepiece line.\n\nHe earned his Ph.D. and M.S. in Materials Science and Engineering at Cornell University, an M.S. in Electrical and Computer Engineering at KAUST, and a B.S. in Electrical and Electronics Engineering at King Faisal University. At Cornell he developed a method that combines dielectric spectroscopy with Hansen affinity parameters to read pore connectivity and surface chemistry, published in Energy & Fuels, and later taught the Innovation Collaborative courses as a Visiting Lecturer. He has also worked in materials R&D at Virgin Hyperloop One.\n\nHe turns research into ventures: two Cornell invention disclosures led to NanoCapture Technologies, for safer carbon storage, and AquaPurge, for removing PFAS from water, shaped by six NSF and NASA I-Corps programs.\n\nAn IEEE Senior Member and ACS Bridge Fellow, he chairs the IEEE Ithaca Section, has chaired sessions at APS and ACS national meetings, and has mentored more than 30 students."]
  ]
};
