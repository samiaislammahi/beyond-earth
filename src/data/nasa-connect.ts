export interface NasaResearcher {
  id: string;
  name: string;
  roleOrFocus: string;
  team: string;
  institution: string;
  email: string;
  phone?: string;
  officialPageUrl: string;
  officialPageLabel: string;
  publications: { title: string; url: string; year: string }[];
  researchTopics: string[];
}

export const NASA_CONNECT_CONTENT = {
  disclaimer:
    "Independent Initiative Notice: BEYOND EARTH is an independent educational and research platform. It is not affiliated with, endorsed by, sponsored by, or officially connected to NASA or the NASA Glenn Research Center. All directory entries below link strictly to officially published public pages and professional channels on nasa.gov.",
  heroSubtitle:
    "Discover NASA Glenn research areas and connect responsibly through officially published public channels.",
  facilityHighlights: [
    {
      name: "Environmental Effects and Coatings Team",
      summary:
        "Works on aerospace materials, protective coatings, and extreme-environment durability (Space Environments Materials, Aero Environments Materials, Extreme Environments Testing Capabilities).",
      officialUrl:
        "https://www.nasa.gov/glenn/research/environmental-effects-coatings/",
    },
    {
      name: "Lunar Environment Structural Test Rig (LESTR)",
      summary:
        "Research facility at NASA Glenn supporting cryogenic-vacuum mechanical evaluation including textile testing of spacesuit and habitat fabrics.",
      officialUrl:
        "https://www.nasa.gov/centers-and-facilities/glenn/lunar-environment-structural-test-rig/",
    },
    {
      name: "NASA Glenn Office of STEM Engagement",
      summary:
        "Official outreach channel for students, educators, and STEM educational programs (GRC-Ed-Opportunities@mail.nasa.gov).",
      officialUrl: "https://www.nasa.gov/glenn-stem/",
    },
  ],
  contactSteps: [
    {
      step: "01",
      title: "Find a Researcher",
      description:
        "Browse verified NASA Glenn research teams and expertise areas matching space materials, coatings, or cryogenic testing.",
    },
    {
      step: "02",
      title: "Read Research Profiles",
      description:
        "Review their official NASA facility pages, active research topics, and published technical reports on NTRS before writing.",
    },
    {
      step: "03",
      title: "Contact Researcher",
      description:
        "Reach out respectfully using only officially published professional emails or official nasa.gov contact pages (no unauthorized private messaging).",
    },
    {
      step: "04",
      title: "Ask a Research Question",
      description:
        "Prepare a clear, concise academic question or inquiry—and optionally share it with the BEYOND EARTH community first.",
    },
  ],
  researchers: [
    {
      id: "sharon-miller",
      name: "Sharon Miller",
      roleOrFocus: "Space Environments Materials",
      team: "Environmental Effects and Coatings Branch",
      institution: "NASA Glenn Research Center",
      email: "sharon.k.miller@nasa.gov",
      officialPageUrl:
        "https://www.nasa.gov/glenn/research/environmental-effects-coatings/",
      officialPageLabel: "Official NASA Glenn Environmental Effects & Coatings",
      publications: [
        {
          title: "Atomic Oxygen Erosion Data from the MISSE 2-8 Missions",
          url: "https://ntrs.nasa.gov/citations/20190025445",
          year: "2019",
        },
        {
          title:
            "Abrasion of candidate spacesuit fabrics by simulated lunar dust (Gaier, Meador, Rogers, & Sheehy — related GRC literature)",
          url: "https://ntrs.nasa.gov/citations/20090040698",
          year: "2009",
        },
      ],
      researchTopics: [
        "Space environment durability",
        "Atomic oxygen & UV exposure",
        "Protective coatings & MISSE materials",
      ],
    },
    {
      id: "bryan-harder",
      name: "Bryan Harder",
      roleOrFocus: "Aero Environments Materials",
      team: "Environmental Effects and Coatings Branch",
      institution: "NASA Glenn Research Center",
      email: "bryan.harder@nasa.gov",
      officialPageUrl:
        "https://www.nasa.gov/glenn/research/environmental-effects-coatings/",
      officialPageLabel: "Official NASA Glenn Environmental Effects & Coatings",
      publications: [
        {
          title:
            "The Development and Use of a Natural Gas/Oxygen Burner Rig for Environmental Barrier Coating and Ceramic Matrix Composite Technology Maturation",
          url: "https://ntrs.nasa.gov/citations/20230003704",
          year: "2023",
        },
        {
          title:
            "Natural Gas/Oxygen Burner Rig at The NASA Glenn Materials Research Laboratory",
          url: "https://ntrs.nasa.gov/citations/20220002202",
          year: "2022",
        },
      ],
      researchTopics: [
        "Environmental barrier coatings",
        "High-temperature aerospace materials",
        "Burner rig durability evaluation",
      ],
    },
    {
      id: "craig-robinson",
      name: "Craig Robinson",
      roleOrFocus: "Extreme Environments Testing Capabilities",
      team: "Environmental Effects and Coatings Branch",
      institution: "NASA Glenn Research Center",
      email: "raymond.robinson-1@nasa.gov",
      officialPageUrl:
        "https://www.nasa.gov/glenn/research/environmental-effects-coatings/",
      officialPageLabel: "Official NASA Glenn Environmental Effects & Coatings",
      publications: [
        {
          title:
            "Mach 0.3 Burner Rig Facility at the NASA Glenn Materials Research Laboratory",
          url: "https://ntrs.nasa.gov/citations/20110008403",
          year: "2011",
        },
      ],
      researchTopics: [
        "Extreme environment testing",
        "Materials testing rigs",
        "Thermal & oxidative evaluation",
      ],
    },
    {
      id: "andrew-ring",
      name: "Andrew Ring",
      roleOrFocus: "Cryogenic and Mechanical Evaluation Lab Manager",
      team: "Lunar Environment Structural Test Rig (LESTR)",
      institution: "NASA Glenn Research Center",
      email: "Andrew.J.Ring@nasa.gov",
      phone: "216-433-9623",
      officialPageUrl:
        "https://www.nasa.gov/centers-and-facilities/glenn/lunar-environment-structural-test-rig/",
      officialPageLabel: "Official NASA Glenn LESTR Facility Page",
      publications: [
        {
          title:
            "Lunar Environment Structural Test Rig (LESTR) — Cryogenic Vacuum Mechanical Testing",
          url: "https://www.nasa.gov/centers-and-facilities/glenn/lunar-environment-structural-test-rig/",
          year: "Official Facility",
        },
      ],
      researchTopics: [
        "Cryogenic mechanical testing (40 K–125 K)",
        "Lunar South Pole simulation",
        "Spacesuit & habitat textile mechanical evaluation",
      ],
    },
    {
      id: "ariel-dimston",
      name: "Ariel Dimston",
      roleOrFocus: "Technical Lead — Lunar Environment Structural Test Rig",
      team: "Lunar Environment Structural Test Rig (LESTR)",
      institution: "NASA Glenn Research Center",
      email: "Ariel.E.Dimston@nasa.gov",
      phone: "216-433-2893",
      officialPageUrl:
        "https://www.nasa.gov/centers-and-facilities/glenn/lunar-environment-structural-test-rig/",
      officialPageLabel: "Official NASA Glenn LESTR Facility Page",
      publications: [
        {
          title:
            "Lunar Environment Structural Test Rig (LESTR) — High-Vacuum Load Frame Overview",
          url: "https://www.nasa.gov/centers-and-facilities/glenn/lunar-environment-structural-test-rig/",
          year: "Official Facility",
        },
      ],
      researchTopics: [
        "Dry cryocooler vacuum mechanical rigs",
        "Structural load testing in vacuum",
        "Lunar surface material characterization",
      ],
    },
    {
      id: "grc-stem-engagement",
      name: "NASA Glenn Office of STEM Engagement",
      roleOrFocus: "Student, Educator & STEM Learning Inquiries",
      team: "NASA Glenn STEM Engagement",
      institution: "NASA Glenn Research Center",
      email: "GRC-Ed-Opportunities@mail.nasa.gov",
      officialPageUrl: "https://www.nasa.gov/glenn-stem/",
      officialPageLabel: "Official NASA Glenn STEM Learning Resources",
      publications: [
        {
          title: "NASA Glenn Learning Resources & STEM Opportunities",
          url: "https://www.nasa.gov/glenn-stem/",
          year: "Official Portal",
        },
      ],
      researchTopics: [
        "Student & educator programs",
        "STEM educational pathways",
        "Academic outreach & engineering institutes",
      ],
    },
  ] satisfies NasaResearcher[],
  emailTemplateFields: {
    defaultBody: `Dear Dr. [Researcher's Name],

My name is [Your Name], and I am a student/researcher interested in advanced materials, textile science, and aerospace applications.

I recently explored your research on [Specific Research Topic] at NASA Glenn Research Center.

I would be grateful if you could share any publicly available research resources or guidance relevant to my academic interests.

Thank you for your time and consideration.

Best regards,
[Your Name]
[University / Institution]
[Country]
[Professional Profile Link]`,
  },
  qaCategories: [
    {
      type: "ask_scientist" as const,
      label: "Ask a Scientist",
      description:
        "Submit a question to the BEYOND EARTH community board first. Forwarding to an official NASA published contact happens only with your explicit consent via official channels.",
    },
    {
      type: "discussion" as const,
      label: "Research Discussion",
      description:
        "Open peer discussions among textile engineering students, educators, and space materials enthusiasts.",
    },
    {
      type: "collaboration" as const,
      label: "Research Collaboration",
      description:
        "Express interest in joint undergraduate/graduate studies, material characterization, or literature reviews.",
    },
    {
      type: "expert_answer" as const,
      label: "Expert Answers",
      description:
        "Published responses shared only when a verified researcher explicitly consents to publish their educational guidance.",
    },
  ],
} as const;
