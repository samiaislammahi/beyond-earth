export interface LearningModule {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Upcoming";
  comingSoon?: boolean;
  summary: string;
  image: string;
  imageAlt: string;
  imageClass?: string;
  learningOutcomes: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export interface FiberProfile {
  id: string;
  name: string;
  category: "PDF Morphology Reference" | "High-Performance Space Fiber";
  crossSectionShape: string;
  longitudinalAppearance: string;
  keyProperties: string;
  spaceRelevance: string;
  burnBehavior: string;
  accentColor: string;
}

export interface LabProtocol {
  id: string;
  experimentTitle: string;
  objective: string;
  requiredMaterials: string[];
  experimentalProcedure: string[];
  observationColumns: string[];
  resultAndDiscussion: string[];
  safetyInstructions: string[];
}

export interface QuizQuestion {
  id: string;
  category:
    | "Textile Engineering"
    | "Space Materials"
    | "Spacesuit Systems"
    | "Scientific Challenges";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LEARNING_MODULES: LearningModule[] = [
  {
    slug: "fiber-identification",
    number: "01",
    title: "Fiber Identification Lab",
    subtitle: "Fiber Identification & Morphology",
    level: "Beginner",
    summary:
      "Examine microscopic cross-sections and structural properties across natural, regenerated, synthetic, and high-performance space fibers.",
    image: "/images/value-microscopy.jpg",
    imageAlt: "Optical microscopy and spectral analysis of textile fibers",
    learningOutcomes: [
      "Distinguish circular, dog-bone, trilobal, serrated, and triangular cross-sections under microscopy.",
      "Compare baseline reference fibers (Acetate, Cotton, Nylon, Polyester, Rayon, Silk) against high-performance Aramid, High-Tenacity Polyester, and High-Tenacity Nylon.",
      "Relate polymer chain orientation and crystallinity to tensile strength and abrasion resistance.",
    ],
    sections: [
      {
        heading: "Why Fiber Morphology Matters for Space Textiles",
        paragraphs: [
          "Before a textile substrate can be coated or assembled into a protective spacesuit layer, engineers characterize its fiber geometry, cross-sectional profile, linear density, and chemical resistance.",
          "Cross-sectional shape governs surface contact area, bending stiffness, air trapping efficiency, and how particles such as lunar dust interact mechanically with yarn bundles.",
        ],
        bullets: [
          "Trilobal & serrated surfaces trap fine particulates differently than smooth circular filaments.",
          "Aramid chains exhibit rigid aromatic rings offering extraordinary strength-to-weight ratios.",
          "High-tenacity polyester provides dimensional stability for restraint garments; high-tenacity nylon delivers elastic toughness and abrasion resistance.",
        ],
      },
    ],
  },
  {
    slug: "spacesuit-layer-explorer",
    number: "02",
    title: "Spacesuit Layer Explorer",
    subtitle: "Spacesuit Structure & Components",
    level: "Intermediate",
    summary:
      "Dissect the multi-layer architecture of an extravehicular spacesuit from innermost LCVG comfort tricot to outermost Ortho-fabric.",
    image: "/images/nasa-airlock-suit.jpg",
    imageAlt: "Extravehicular mobility unit spacesuit staged in the Quest airlock (NASA)",
    learningOutcomes: [
      "Map all functional zones: Liquid Cooling & Ventilation Garment (LCVG), Pressure Bladder & Restraint, and Thermal Micrometeoroid Garment (TMG).",
      "Understand why no single fiber satisfies thermal, pressure retention, dust, and abrasion requirements simultaneously.",
      "Inspect reference thickness profiles including Ortho-fabric (0.56 mm), 7-layer Mylar (0.42 mm), STF-Kevlar 1148 (0.25 mm), and Urethane-coated Nylon (0.32 mm).",
    ],
    sections: [
      {
        heading: "System-Level Textile Architecture",
        paragraphs: [
          "A spacesuit is not simply a garment. It is a complex protective system designed to support human survival and mobility during extravehicular activities (EVAs).",
          "Each textile stratum serves a dedicated mechanical, thermal, or life-support function, while preserving astronaut joint mobility.",
        ],
        bullets: [
          "Outer TMG Cover (Ortho-fabric) absorbs mechanical abrasion, micrometeoroid impact, and UV exposure.",
          "Multi-Layered Insulation (7 aluminized Mylar layers) blocks radiative heat gain and loss in vacuum.",
          "Dacron restraint carries hoop and axial pressure loads over the urethane-coated nylon bladder.",
        ],
      },
    ],
  },
  {
    slug: "thermal-insulation",
    number: "03",
    title: "Thermal Insulation Lab",
    subtitle: "Heat Transfer & Insulating Capability",
    level: "Intermediate",
    summary:
      "Explore conductive, convective, and radiative heat loss mechanisms in fabric structures and Multi-Layered Insulation (MLI).",
    image: "/images/about-vision-mars.jpg",
    imageAlt: "Astronaut suit operating under extreme planetary thermal gradients",
    learningOutcomes: [
      "Compare atmospheric air-trapping textile insulation with vacuum Multi-Layered Insulation (MLI).",
      "Analyze how trapped air pockets reduce convective and conductive heat loss in terrestrial protective garments.",
      "Observe why a single fabric layer cannot represent the thermal performance of a complete multilayer spacesuit assembly.",
    ],
    sections: [
      {
        heading: "From Trapped Air to Reflective Vacuum Barriers",
        paragraphs: [
          "On Earth, porous textile weaves trap pockets of still air, dramatically lowering conductive and convective heat transfer between the human body and a cold environment.",
          "In the vacuum of space or the lunar surface, convective air pockets vanish; radiative heat transfer dominates, requiring low-emissivity aluminized Mylar layers separated by low-conductance spacer scrims.",
        ],
        bullets: [
          "Conduction: controlled by fiber solid fraction and contact points.",
          "Convection: suppressed in Earth atmospheres by micro-porous fiber networks; absent in hard vacuum.",
          "Radiation: suppressed by multiple reflective aluminized polymer shields.",
        ],
      },
    ],
  },
  {
    slug: "textile-testing",
    number: "04",
    title: "Textile Testing Lab",
    subtitle: "GSM, Tensile Strength, Abrasion & Coating Add-On",
    level: "Advanced",
    summary:
      "Master standard textile metrology including ISO 13934-1 tensile testing, ISO 12947-2 Martindale abrasion, ISO 11092 thermal resistance, and ASTM D1388 stiffness.",
    image: "/images/nasa-citadel-glove.jpg",
    imageAlt: "Precision mechanical durability testing of a spacesuit glove (NASA)",
    learningOutcomes: [
      "Calculate exact coating add-on (%) from pre- and post-treatment conditioned dry masses.",
      "Interpret directional improvement metrics for higher-is-better vs lower-is-better properties.",
      "Apply standard laboratory sampling rules (warp vs weft testing, conditioning, n >= 5 independent specimens).",
    ],
    sections: [
      {
        heading: "Repeatable Metrology & Comparative Controls",
        paragraphs: [
          "Reliable evaluation begins with pairing untreated control fabrics (G1) alongside PU-coated (G2), Silicone-coated (G3), Antistatic-treated (G4), and Combined (G5) specimens conditioned under identical temperature and relative humidity.",
          "Standards such as ISO 13934-1, ISO 12947-2, ISO 11092, and ASTM D1388 are only claimed as followed when their specified procedure is strictly implemented.",
        ],
      },
    ],
  },
  {
    slug: "smart-textiles",
    number: "05",
    title: "Smart Textiles & Wearable Sensors",
    subtitle: "Embedded Telemetry & Astronaut Bio-Sensing",
    level: "Upcoming",
    comingSoon: true,
    summary:
      "Planned module investigating conductive yarns, strain-sensing weaves, and physiological monitoring integrated into LCVG and glove liners.",
    image: "/images/about-story-lab.jpg",
    imageAlt: "Advanced fiber prototype evaluation in aerospace textile laboratory",
    learningOutcomes: [
      "Coming Soon: Conductive polymer filament integration into flexible knit substrates.",
      "Coming Soon: Strain-gauge textile paths for joint mobility and fatigue telemetry.",
      "Coming Soon: Wash/flex durability and EMI shielding challenges inside EVA assemblies.",
    ],
    sections: [
      {
        heading: "Upcoming Curriculum Preview",
        paragraphs: [
          "This module corresponds to Future Research Directions outlined in the BEYOND EARTH proposal: smart textiles with embedded sensors and flexible protective interfaces.",
          "Interactive simulations and experimental guides for smart wearable space textiles are currently in development.",
        ],
      },
    ],
  },
  {
    slug: "dust-mitigation",
    number: "06",
    title: "Electrostatic Dust Mitigation",
    subtitle: "Surface Charge Control & Regolith Adhesion",
    level: "Upcoming",
    comingSoon: true,
    summary:
      "Planned module exploring antistatic finishes, surface electrical resistance (Ω), and active/passive dust-repelling fabric architectures.",
    image: "/images/nasa-misse-tray.jpg",
    imageAlt: "Space environment exposure hardware tray for materials durability (NASA)",
    imageClass: "object-top",
    learningOutcomes: [
      "Coming Soon: Surface resistance measurement under controlled humidity conditioning.",
      "Coming Soon: Triboelectric charging of woven polymers against fine mineral dust.",
      "Coming Soon: Synergistic hydrophobic-antistatic coating engineering.",
    ],
    sections: [
      {
        heading: "Upcoming Curriculum Preview",
        paragraphs: [
          "Lunar regolith carries sharp, abrasive electrostatic charges that cling tenaciously to spacesuit outer fabrics and penetrate weave interstices.",
          "This upcoming module will provide interactive tools exploring electrostatic dust mitigation technologies and antistatic polymer coatings.",
        ],
      },
    ],
  },
];

export const FIBER_PROFILES: FiberProfile[] = [
  {
    id: "acetate",
    name: "Acetate",
    category: "PDF Morphology Reference",
    crossSectionShape: "Lobed / irregular crenulated contour (clover-like)",
    longitudinalAppearance: "Smooth surface with 1–2 distinct longitudinal striations",
    keyProperties: "Soft drape, moderate thermoplasticity, lower wet strength",
    spaceRelevance: "Morphology reference baseline in comparative microscopy training",
    burnBehavior: "Melts and burns with vinegar-like acetic acid odor; hard black bead",
    accentColor: "#94A3B8",
  },
  {
    id: "cotton",
    name: "Cotton",
    category: "PDF Morphology Reference",
    crossSectionShape: "Collapsed kidney-bean / ear-shaped with central lumen",
    longitudinalAppearance: "Flat, ribbon-like fiber with natural spiral twists (convolutions)",
    keyProperties: "Hydrophilic cellulose, breathable, biodegradable, combusts readily",
    spaceRelevance: "Used historically in inner comfort undergarments; unsuitable for outer EVA shells due to moisture & flammability",
    burnBehavior: "Burns rapidly without melting; paper odor and soft gray ash",
    accentColor: "#60A5FA",
  },
  {
    id: "nylon",
    name: "Nylon (Polyamide)",
    category: "PDF Morphology Reference",
    crossSectionShape: "Circular (standard melt-spun) or trilobal / Y-shaped engineered profile",
    longitudinalAppearance: "Smooth, uniform cylindrical or lobed rod",
    keyProperties: "High elasticity, toughness, exceptional abrasion resistance",
    spaceRelevance: "Core polymer in LCVG tricot/spandex layers, urethane-coated pressure bladders, and neoprene-coated TMG liners",
    burnBehavior: "Shrinks away from flame, melts with celery-like odor into tough gray/amber bead",
    accentColor: "#22D3EE",
  },
  {
    id: "polyester",
    name: "Polyester (PET)",
    category: "PDF Morphology Reference",
    crossSectionShape: "Smooth circular (or engineered hollow/trilobal)",
    longitudinalAppearance: "Uniform, featureless cylindrical filament with fine delustrant specks",
    keyProperties: "High dimensional stability, low moisture regain, strong tensile modulus",
    spaceRelevance: "Basis of Dacron restraint layers and candidate comparative synthetic substrate (S2) in BEYOND EARTH proposal",
    burnBehavior: "Melts and shrinks with sweet aromatic chemical odor and hard dark bead",
    accentColor: "#3B82F6",
  },
  {
    id: "rayon",
    name: "Rayon (Viscose)",
    category: "PDF Morphology Reference",
    crossSectionShape: "Serrated / deeply indented irregular oval",
    longitudinalAppearance: "Multiple fine longitudinal striations along the shaft",
    keyProperties: "Regenerated cellulose, high absorbency, lower wet tensile strength",
    spaceRelevance: "Classical morphology benchmark contrasting regenerated vs melt-spun filaments",
    burnBehavior: "Burns rapidly like cotton without melting; minimal light ash",
    accentColor: "#818CF8",
  },
  {
    id: "silk",
    name: "Silk",
    category: "PDF Morphology Reference",
    crossSectionShape: "Rounded triangular with smooth edges",
    longitudinalAppearance: "Smooth, lustrous, slightly varying filament diameter",
    keyProperties: "Natural protein fibroin, high luster, smooth hand",
    spaceRelevance: "Reference natural filament geometry in microscopic cross-section identification",
    burnBehavior: "Burns slowly, self-extinguishes; burning hair/protein odor with crushable black bead",
    accentColor: "#38BDF8",
  },
  {
    id: "aramid",
    name: "Aramid (Proposal Substrate S1)",
    category: "High-Performance Space Fiber",
    crossSectionShape: "Smooth round filament with highly oriented crystalline skin-core structure",
    longitudinalAppearance: "Golden-yellow uniform high-modulus filament",
    keyProperties: "High strength-to-weight performance, inherent thermal & cut resistance",
    spaceRelevance: "Primary high-performance protective substrate (S1) in the BEYOND EARTH proposal and component of Ortho-fabric",
    burnBehavior: "Does not melt; chars only at extreme temperatures and self-extinguishes",
    accentColor: "#FBBF24",
  },
];

export const LAB_PROTOCOLS: LabProtocol[] = [
  {
    id: "coating-addon-gravimetric",
    experimentTitle:
      "Protocol 01: Polymeric Coating Application & Dry Add-On Gravimetric Analysis",
    objective:
      "Prepare conditioned textile substrates (Aramid, Polyester, Nylon), apply PU, Silicone, Antistatic, or Combined finishes, and quantify dry coating add-on (%).",
    requiredMaterials: [
      "Conditioned textile substrates (Aramid, High-tenacity Polyester, High-tenacity Nylon) — minimum 5 specimens per condition",
      "Water-based Polyurethane (PU) coating dispersion, Silicone-based coating, and Antistatic functional finish",
      "Precision analytical balance (0.001 g resolution)",
      "Laboratory padding mangle or drawdown applicator & curing oven",
      "Standard conditioning chamber / controlled ambient conditioning rack",
    ],
    experimentalProcedure: [
      "Select and identify textile substrates; record fabric construction, yarn count, initial GSM, thickness, and dimensions.",
      "Condition untreated specimens under controlled laboratory temperature and humidity.",
      "Weigh each conditioned specimen to record dry pre-treatment mass W₁ (g).",
      "Apply the selected finish consistently across G2 (PU), G3 (Silicone), G4 (Antistatic), and G5 (Combined) groups, keeping G1 as untreated control.",
      "Dry and cure specimens strictly according to the coating supplier's technical datasheet.",
      "Re-condition treated specimens under identical laboratory conditions, then record dry post-treatment mass W₂ (g).",
      "Calculate Coating add-on (%) = [(W₂ − W₁) / W₁] × 100.",
    ],
    observationColumns: [
      "Specimen ID",
      "Substrate (S1/S2/S3)",
      "Treatment Group (G1–G5)",
      "W₁ Before (g)",
      "W₂ After (g)",
      "Add-on (%)",
      "Visual Surface Notes",
    ],
    resultAndDiscussion: [
      "Compare mean add-on (%) and standard deviation across at least 5 independent specimens per group.",
      "Inspect coating uniformity and verify absence of premature cracking or delamination before mechanical tests.",
    ],
    safetyInstructions: [
      "Review the Safety Data Sheet (SDS) of every coating chemical before opening containers.",
      "Wear chemical-resistant gloves, safety goggles, and lab coat during preparation and curing.",
      "Perform coating application and thermal curing inside an adequately ventilated fume hood or extraction zone.",
    ],
  },
  {
    id: "dust-retention-lab",
    experimentTitle:
      "Protocol 02: Controlled Inert Dust Retention & Surface Cleanability Test",
    objective:
      "Compare the retained mass (mg/cm²) of an approved inert dust simulant across untreated and coated fabric surfaces under standardized exposure and removal.",
    requiredMaterials: [
      "Equal-sized, pre-conditioned fabric specimens (known surface area in cm²)",
      "SDS-verified commercial inert dust simulant (NO hazardous fine crystalline silica)",
      "Analytical balance (0.1 mg precision)",
      "Containment tray, standardized shaker/air-jet removal setup, and soft brush or defined tap jig",
    ],
    experimentalProcedure: [
      "Document dust particle type, particle-size distribution, and SDS confirmation.",
      "Condition specimens and record clean initial mass (mg).",
      "Apply a fixed mass of inert dust simulant uniformly onto the specimen surface for a defined exposure duration.",
      "Execute the standardized dust removal procedure identically for every specimen.",
      "Re-weigh specimen after removal and compute retained dust mass per unit area (mg/cm²).",
      "Compute Percentage reduction (%) = [(Control value − Treated value) / Control value] × 100.",
    ],
    observationColumns: [
      "Specimen ID",
      "Area (cm²)",
      "Clean Mass (mg)",
      "Post-Removal Mass (mg)",
      "Retained Dust (mg/cm²)",
      "% Reduction vs Control",
    ],
    resultAndDiscussion: [
      "Report clearly that this is a comparative laboratory test, not a validated lunar dust simulation.",
      "Correlate dust retention reduction with coating smoothness, surface resistance, and fabric stiffness.",
    ],
    safetyInstructions: [
      "Hazardous fine silica dust or uncontrolled powders MUST NOT be handled in an ordinary laboratory.",
      "Wear particulate respirator/mask, eye protection, and gloves when handling any fine inert powder.",
      "Use enclosed dust containment and clean surfaces with damp wipes/HEPA vacuum — never blow dry dust into room air.",
    ],
  },
  {
    id: "mechanical-stiffness-lab",
    experimentTitle:
      "Protocol 03: Tensile Strength, Martindale Abrasion & Bending Stiffness Comparison",
    objective:
      "Evaluate protective trade-offs between breaking force, abrasion cycles, and bending flexibility across coated and control fabrics.",
    requiredMaterials: [
      "Universal tensile testing machine configured for ISO 13934-1 (separate warp & weft specimens)",
      "Martindale abrasion tester configured for ISO 12947-2",
      "Cantilever stiffness tester configured for ASTM D1388 bending length",
      "Dedicated separate specimens for destructive testing",
    ],
    experimentalProcedure: [
      "Prepare separate conditioned specimens for destructive tensile and abrasion tests (minimum 5 per group where feasible).",
      "Run tensile tests separately in warp and weft directions; record breaking force (N) and elongation (%).",
      "Run Martindale abrasion under selected test pressure until defined endpoint; record cycle count, mass loss (%), and visible coating cracking/peeling.",
      "Measure bending length / stiffness index per ASTM D1388 to quantify any loss in fabric flexibility caused by coatings.",
    ],
    observationColumns: [
      "Sample Group",
      "Warp Force (N)",
      "Elongation (%)",
      "Martindale Cycles",
      "Bending Length (cm)",
      "Coating Damage Notes",
    ],
    resultAndDiscussion: [
      "Assess statistical significance (α = 0.05 via ANOVA after checking normality, independence, and variance assumptions).",
      "Evaluate Hypothesis H3 & H4: does the highest dust/abrasion protection carry a stiffness penalty?",
    ],
    safetyInstructions: [
      "Keep hands clear of moving tensile crossheads and Martindale eccentric drive assemblies.",
      "Ensure safety shields are closed during high-load aramid tensile failure.",
      "Only claim compliance with ISO or ASTM standards if every procedural clause of the standard is followed.",
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    category: "Spacesuit Systems",
    question:
      "Which outer spacesuit layer serves as the first line of defense against micrometeoroids, thermal extremes, and abrasion?",
    options: [
      "LCVG Liner (Nylon Tricot)",
      "TMG Cover (Ortho-fabric)",
      "Pressure Garment Bladder (Urethane-coated Nylon)",
      "Dacron Restraint Layer",
    ],
    correctIndex: 1,
    explanation:
      "The Thermal Micrometeoroid Garment (TMG) cover made of Ortho-fabric forms the outermost protective textile barrier.",
  },
  {
    id: "q2",
    category: "Spacesuit Systems",
    question:
      "In the spacesuit cross-section schematic, how many aluminized Mylar layers are shown in the Multi-Layered Insulation (MLI) reference stack?",
    options: ["2 layers", "4 layers", "7 layers", "15 layers"],
    correctIndex: 2,
    explanation:
      "The background schematic highlights 7 layers of aluminized Mylar (0.42 mm combined reference thickness) beneath Ortho-fabric.",
  },
  {
    id: "q3",
    category: "Textile Engineering",
    question:
      "If a conditioned fabric weighs W₁ = 4.00 g before treatment and W₂ = 4.48 g after curing, what is the Coating Add-on (%)?",
    options: ["10.71%", "12.00%", "4.80%", "8.92%"],
    correctIndex: 1,
    explanation:
      "Coating add-on (%) = [(W₂ − W₁) / W₁] × 100 = [(4.48 − 4.00) / 4.00] × 100 = 12.00%.",
  },
  {
    id: "q4",
    category: "Textile Engineering",
    question:
      "Which standard is proposed in the research proposal specifically for measuring fabric stiffness (bending length)?",
    options: ["ISO 13934-1", "ISO 12947-2", "ISO 11092", "ASTM D1388"],
    correctIndex: 3,
    explanation:
      "ASTM D1388 is the Standard Test Method for Stiffness of Fabrics; ISO 13934-1 covers tensile properties, ISO 12947-2 Martindale abrasion, and ISO 11092 thermal/water-vapour resistance.",
  },
  {
    id: "q5",
    category: "Space Materials",
    question:
      "Why does the BEYOND EARTH proposal state that a single fabric layer cannot represent the thermal performance of a spacesuit?",
    options: [
      "Because single layers always ignite in oxygen",
      "Because complete spacesuits combine LCVG cooling, bladder/restraint layers, and reflective vacuum MLI stacks",
      "Because thermal resistance cannot be measured on textiles",
      "Because only cotton is tested for thermal resistance",
    ],
    correctIndex: 1,
    explanation:
      "As noted in Section 12.4, thermal resistance on an individual coated fabric provides comparative substrate insight, whereas a full spacesuit relies on multilayered MLI and active LCVG thermal regulation.",
  },
  {
    id: "q6",
    category: "Space Materials",
    question:
      "For a metric where a LOWER value is desirable (such as dust retention in mg/cm²), which formula correctly measures improvement?",
    options: [
      "[(Treated − Control) / Control] × 100",
      "[(Control − Treated) / Control] × 100",
      "[(W₂ − W₁) / W₂] × 100",
      "(Control + Treated) / 2",
    ],
    correctIndex: 1,
    explanation:
      "Section 14 specifies Percentage reduction (%) = [(Control value − Treated value) / Control value] × 100 when lower values indicate improvement.",
  },
  {
    id: "q7",
    category: "Textile Engineering",
    question:
      "Under optical microscopy, which fiber exhibits a collapsed kidney-bean cross-section with a central lumen and ribbon-like convolutions?",
    options: ["Polyester", "Cotton", "Silk", "Nylon"],
    correctIndex: 1,
    explanation:
      "Mature cotton fibers display a distinctive bean/kidney-shaped cross-section with a central lumen and natural longitudinal twists.",
  },
  {
    id: "q8",
    category: "Space Materials",
    question:
      "Which critical safety constraint does Section 10 & 19 enforce regarding dust retention experiments in a standard textile lab?",
    options: [
      "Import authentic Apollo regolith directly onto open lab benches",
      "Select an SDS-verified inert dust simulant and never handle hazardous fine silica dust or uncontrolled powders",
      "Skip SDS checks for commercial powders",
      "Report commercial dust results as full NASA flight qualification",
    ],
    correctIndex: 1,
    explanation:
      "Section 10 & 19 strictly mandate SDS verification, proper PPE/ventilation, and prohibit hazardous fine silica dust or claiming NASA space qualification without formal evidence.",
  },
  {
    id: "q9",
    category: "Scientific Challenges",
    question:
      "Challenge: A PU coating lowers dust retention by 35% on Nylon (S3) but increases bending stiffness by 48%. Following Section 4 & Hypothesis H4, what is the sound scientific next step?",
    options: [
      "Discard the stiffness measurements because dust retention improved",
      "Evaluate the multi-property trade-off across all groups (PU, Silicone, Antistatic, Combined) and verify statistical significance at α = 0.05",
      "Immediately publish the PU coating as flight-qualified for lunar EVA",
      "Stop using untreated control group G1",
    ],
    correctIndex: 1,
    explanation:
      "Hypothesis H4 states that the best-performing material depends on balancing multiple properties rather than a single metric, analyzed objectively against untreated control G1.",
  },
  {
    id: "q10",
    category: "Scientific Challenges",
    question:
      "Challenge: You have 5 specimens per treatment condition, and Section 12 requires tensile and Martindale abrasion testing. Should the exact same 5 cloth swatches undergo both tests?",
    options: [
      "Yes, run tensile breaking force first and then abrade the torn fragments",
      "No — Section 11.2 specifies preparing separate specimens for destructive tests such as tensile and abrasion testing",
      "Only test warp direction to save specimens",
      "Skip conditioning before the second test",
    ],
    correctIndex: 1,
    explanation:
      "Section 11.2 explicitly specifies preparing separate independent conditioned specimens for destructive tests such as tensile strength and Martindale abrasion.",
  },
];
