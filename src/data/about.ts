export interface CoreValue {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageClass?: string;
  metricTag: string;
}

export const HOME_CONTENT = {
  brand: "BEYOND EARTH",
  tagline: "THE FUTURE OF SPACE TEXTILES",
  pillars: [
    "Space Suit Engineering",
    "Advanced Textiles",
    "Material Innovation",
  ],
  missionHeading: "Our Research Mission",
  missionText:
    "To explore advanced textile materials and protective clothing technologies that can make future space exploration safer, smarter and more sustainable.",
  founderCredit: "Founded by Samia Islam Mahi",
  primaryVideo: {
    id: "VRpHuznm0j0",
    embedUrl: "https://www.youtube.com/embed/VRpHuznm0j0",
    watchUrl: "https://youtu.be/VRpHuznm0j0",
    title: "How Does a Spacesuit Work? (NASA)",
    caption:
      "Visual engineering breakdown of extravehicular activity (EVA) spacesuit subsystems, protective textile layers, and life-support integration.",
  },
  secondaryVideo: {
    id: "reuwxxFVM1c",
    embedUrl: "https://www.youtube.com/embed/reuwxxFVM1c",
    watchUrl: "https://youtu.be/reuwxxFVM1c",
    title: "Inside the Lab Where NASA Spacesuits for Artemis II Are Made",
    caption:
      "Behind-the-scenes look at modern spacesuit fabric assembly, precision tailoring, and protective system testing for lunar exploration.",
  },
} as const;

export const ABOUT_CONTENT = {
  heroTitle: "Explore Beyond Our Planet.",
  heroSubtitle:
    "Discover Space Science, Advanced Materials and the Future of Human Exploration.",
  tags: ["Space Science", "Research", "Innovation"],
  story: {
    title: "1. Our Story",
    image: "/images/about-story-lab.jpg",
    imageAlt:
      "Materials engineers inspecting translucent electrospun nanofiber fabric beside a prototype spacesuit in a research laboratory",
    paragraphs: [
      "BEYOND EARTH was founded with a vision to explore the possibilities of advanced textile materials beyond the boundaries of our planet.",
      "The initiative emerged from an interest in Textile Engineering and a growing curiosity about how innovative materials can contribute to human space exploration.",
      "Textiles are more than the fabrics we wear. They can play an essential role in thermal protection, astronaut safety, environmental protection, wearable technologies, and advanced spacesuit systems.",
      "BEYOND EARTH aims to connect textile science, materials engineering, scientific research, and emerging technologies to explore solutions for the challenges of future space exploration.",
      "Founded by Samia Islam Mahi, a Textile Engineering student (currently pursuing B.Sc.) in Bangladesh, BEYOND EARTH represents a long-term commitment to learning, research, innovation, and scientific collaboration.",
      "Our journey begins with curiosity, grows through research, and looks beyond Earth.",
    ],
  },
  mission: {
    title: "2. Our Mission",
    image: "/images/nasa-glenn-iss-materials.jpg",
    imageAlt:
      "Materials researcher using a precision micropipette during surface treatment testing in a NASA Glenn laboratory (NASA public domain)",
    intro:
      "Our mission is to explore, study, and promote the development of advanced textile and material technologies that may contribute to safer and more sustainable human space exploration.",
    aimHeading: "We aim to:",
    aims: [
      "Investigate high-performance textile materials for extreme environments.",
      "Explore thermal insulation and protective material structures.",
      "Study smart textiles and wearable technologies for astronaut applications.",
      "Apply artificial intelligence and data-driven methods to material performance prediction.",
      "Share scientific knowledge and research resources with students and researchers.",
      "Encourage international academic collaboration and interdisciplinary innovation.",
    ],
    closing:
      "Through continuous learning and research, we seek to contribute to the future of advanced materials engineering.",
  },
  vision: {
    title: "3. Our Vision",
    image: "/images/about-vision-mars.jpg",
    imageAlt:
      "Astronaut in a next-generation articulated EVA spacesuit traversing planetary regolith under a starlit horizon",
    paragraphs: [
      "Our vision is to become a recognized independent research platform dedicated to advanced textiles, protective materials, and innovative material technologies for future space exploration.",
      "We envision a future where textile engineering contributes to the next generation of spacesuits, intelligent wearable systems, thermal protection technologies, and high-performance materials designed for extreme environments.",
      "We aspire to build connections between researchers, universities, engineers, and scientific communities across the world.",
      "Our long-term ambition is to contribute to the global advancement of space materials research and explore opportunities to participate in international aerospace research initiatives.",
    ],
  },
  coreValues: [
    {
      id: "scientific-curiosity",
      title: "Scientific Curiosity",
      description: "Questioning, exploring, and continuously learning.",
      image: "/images/value-microscopy.jpg",
      imageAlt:
        "Researcher examining fiber microstructures under an optical microscope beside spectral analysis displays",
      metricTag: "01 · INQUIRY",
    },
    {
      id: "research-integrity",
      title: "Research Integrity",
      description: "Maintaining honesty, accuracy, and transparency.",
      image: "/images/nasa-misse-tray.jpg",
      imageAlt:
        "Materials International Space Station Experiment specimen tray prepared for controlled environmental exposure (NASA public domain)",
      imageClass: "object-top",
      metricTag: "02 · RIGOR",
    },
    {
      id: "innovation",
      title: "Innovation",
      description: "Exploring new ideas and material technologies.",
      image: "/images/about-story-lab.jpg",
      imageAlt:
        "Electrospun nanofiber membrane evaluation beside an articulated spacesuit prototype",
      metricTag: "03 · SYNTHESIS",
    },
    {
      id: "collaboration",
      title: "Collaboration",
      description: "Learning and advancing through shared knowledge.",
      image: "/images/nasa-airlock-suit.jpg",
      imageAlt:
        "Extravehicular mobility unit spacesuit and gloves staged inside the International Space Station Quest airlock (NASA public domain)",
      metricTag: "04 · NETWORK",
    },
    {
      id: "excellence",
      title: "Excellence",
      description: "Pursuing quality in research and experimentation.",
      image: "/images/nasa-citadel-glove.jpg",
      imageAlt:
        "Precision robotic mechanical durability testing of a spacesuit glove assembly (NASA public domain)",
      metricTag: "05 · PRECISION",
    },
    {
      id: "global-perspective",
      title: "Global Perspective",
      description: "Contributing to scientific progress beyond borders.",
      image: "/images/nasa-earth-horizon.jpg",
      imageAlt:
        "Orbital view of Earth's illuminated horizon from the International Space Station cupola (NASA public domain)",
      metricTag: "06 · ORBIT",
    },
  ] satisfies CoreValue[],
} as const;
