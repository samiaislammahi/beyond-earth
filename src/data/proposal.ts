export interface ProposedMaterial {
  material: string;
  proposedRole: string;
}

export interface SampleGroup {
  group: string;
  condition: string;
}

export interface TestMethodology {
  id: string;
  number: string;
  title: string;
  purpose: string;
  method: string[];
  output: string;
  note?: string;
}

export interface WorkflowStage {
  stage: number;
  label: string;
  title: string;
  description: string;
}

export interface FabricCharacterizationRow {
  sampleId: string;
  fabricType: string;
  gsm: string;
  thickness: string;
  construction: string;
}

export interface TreatmentDetailRow {
  sampleId: string;
  treatment: string;
  dryAddOn: string;
  curingCondition: string;
}

export interface TimelineItem {
  id: string;
  activity: string;
  estimatedDuration: string;
  startWeek: number;
  spanWeeks: number;
}

export interface ProposalReference {
  number: number;
  citation: string;
  url: string;
}

export interface SpacesuitLayer {
  id: string;
  order: number;
  zone: "TMG (Outer)" | "Pressure & Restraint" | "LCVG (Inner)";
  name: string;
  material: string;
  thickness?: string;
  primaryRole: string;
  engineeringNotes: string;
  colorHex: string;
}

export const SPACESUIT_LAYERS: SpacesuitLayer[] = [
  {
    id: "tmg-cover",
    order: 1,
    zone: "TMG (Outer)",
    name: "TMG Cover (Ortho-fabric)",
    material: "Woven blend of Nomex, Kevlar, and Gore-Tex (PTFE)",
    thickness: "0.56 mm thick (outermost reference layer)",
    primaryRole:
      "First line of defense against micrometeoroids, lunar dust abrasion, thermal extremes, and atomic oxygen / UV degradation.",
    engineeringNotes:
      "Balances flame resistance, tear strength, and environmental durability while maintaining articulation across joints.",
    colorHex: "#F1F5F9",
  },
  {
    id: "tmg-insulation",
    order: 2,
    zone: "TMG (Outer)",
    name: "TMG Insulation (Multi-Layered Insulation — MLI)",
    material: "7 layers of aluminized Mylar (reflective polyester film)",
    thickness: "0.42 mm thick (7-layer stack reference)",
    primaryRole:
      "Minimizes radiative heat transfer between the astronaut's pressurized envelope and extreme space temperatures.",
    engineeringNotes:
      "Alternating low-emissivity reflective layers separated by thin scrims prevent conductive thermal bridging in vacuum.",
    colorHex: "#22D3EE",
  },
  {
    id: "tmg-liner",
    order: 3,
    zone: "TMG (Outer)",
    name: "TMG Liner & Protective Interlayer",
    material:
      "Neoprene-coated nylon ripstop (TMG liner); comparative shear-thickening/aramid concepts (STF-Kevlar 1148)",
    thickness: "0.25 mm thick (STF-Kevlar 1148 diagram reference)",
    primaryRole:
      "Provides secondary puncture/abrasion barrier and structural separation beneath the aluminized MLI stack.",
    engineeringNotes:
      "Highlighted in the proposal background schematic alongside Ortho-fabric, 7-layer Mylar, and urethane-coated nylon.",
    colorHex: "#60A5FA",
  },
  {
    id: "restraint-layer",
    order: 4,
    zone: "Pressure & Restraint",
    name: "Restraint Layer (Dacron)",
    material: "High-tenacity Dacron (polyester) woven fabric",
    primaryRole:
      "Bears internal suit pressure loads so the inflated bladder retains an ergonomic human shape without ballooning.",
    engineeringNotes:
      "Must exhibit high tensile strength and dimensional stability under cyclic joint flexing.",
    colorHex: "#3B82F6",
  },
  {
    id: "pressure-bladder",
    order: 5,
    zone: "Pressure & Restraint",
    name: "Pressure Garment Bladder",
    material: "SHPL (~0.2 mm thick) & Urethane-coated nylon / bladder cloth",
    thickness: "0.32 mm thick (bladder cloth reference) / ~0.2 mm SHPL",
    primaryRole:
      "Maintains a breathable, airtight pressurized atmosphere around the astronaut's body during EVA.",
    engineeringNotes:
      "Requires pinhole-free flexible elastomeric coating adhesion even after repeated bending cycles.",
    colorHex: "#818CF8",
  },
  {
    id: "lcvg-outer",
    order: 6,
    zone: "LCVG (Inner)",
    name: "LCVG Outer Layer",
    material: "Nylon / Spandex stretch knit",
    primaryRole:
      "Holds cooling water tubing snugly against the body to maximize conductive thermal regulation.",
    engineeringNotes:
      "Elastic recovery and low bulk prevent chafing and restriction of joint range of motion.",
    colorHex: "#38BDF8",
  },
  {
    id: "lcvg-tubing",
    order: 7,
    zone: "LCVG (Inner)",
    name: "LCVG Water Transport Tubing",
    material: "Fine-bore flexible polymer cooling channels",
    primaryRole:
      "Circulates chilled water throughout the Liquid Cooling and Ventilation Garment to remove metabolic heat.",
    engineeringNotes:
      "Integrated into the knit matrix alongside ventilation ducts for humidity and temperature control.",
    colorHex: "#06B6D4",
  },
  {
    id: "lcvg-liner",
    order: 8,
    zone: "LCVG (Inner)",
    name: "LCVG Liner (Innermost Skin-Contact Layer)",
    material: "Nylon tricot",
    primaryRole:
      "Provides smooth skin comfort, moisture wicking, and low-friction interface next to the astronaut.",
    engineeringNotes:
      "Innermost layer of the integrated EVA suit assembly.",
    colorHex: "#94A3B8",
  },
];

export const SUIT_SUBSYSTEM_CALLOUTS = [
  "TV camera",
  "Lights",
  "Hard upper torso",
  "Insuit drink bag",
  "Display and control module",
  "Temp. control",
  "Oxygen control",
  "Lower torso assembly",
  "Liquid cooling and ventilation garment (LCVG)",
  "Thermal micrometeoroid garment (TMG)",
] as const;

export const RESEARCH_PROPOSAL = {
  documentTypeBadge: "RESEARCH PROPOSAL · PRELIMINARY LABORATORY STUDY DESIGN",
  sectionTag: "A) Advance Spacesuit Material",
  title:
    "Development and Evaluation of Multifunctional Coated Textile Materials for Next-Generation Spacesuit Applications",
  statusNotice:
    "Note: This document is a formal research proposal. No experimental measurements, laboratory results, or NASA qualification claims are fabricated or assumed prior to testing.",
  toc: [
    { id: "introduction", label: "1. Introduction" },
    { id: "background", label: "2. Background of the Research" },
    { id: "surface-treatments", label: "3. Functional Surface Treatments" },
    { id: "problem-statement", label: "4. Problem Statement" },
    { id: "research-aim", label: "5. Research Aim" },
    { id: "research-objectives", label: "6. Research Objectives" },
    { id: "research-questions", label: "7. Research Questions" },
    { id: "research-hypotheses", label: "8. Research Hypotheses" },
    { id: "literature-review", label: "9. Literature Review" },
    { id: "proposed-materials", label: "10. Proposed Materials" },
    { id: "experimental-design", label: "11. Experimental Design" },
    { id: "experimental-methodology", label: "12. Proposed Experimental Methodology" },
    { id: "experimental-workflow", label: "13. Experimental Workflow" },
    { id: "data-analysis", label: "14. Data Analysis Plan" },
    { id: "data-tables", label: "15. Proposed Data Recording Tables" },
    { id: "expected-outcomes", label: "16. Expected Outcomes" },
    { id: "research-significance", label: "17. Research Significance" },
    { id: "limitations", label: "18. Limitations" },
    { id: "safety-ethics", label: "19. Safety and Research Ethics" },
    { id: "timeline", label: "20. Proposed Research Timeline" },
    { id: "conclusion", label: "21. Conclusion" },
    { id: "future-directions", label: "22. Future Research Directions" },
    { id: "references", label: "23. References" },
    { id: "testing-standards", label: "24. Proposed Testing Standards" },
  ],
  introduction: {
    heading: "1. Introduction",
    paragraphs: [
      "Space exploration requires protective systems capable of supporting astronauts in environments that differ significantly from conditions on Earth.",
      "A spacesuit is not simply a garment. It is a complex protective system designed to support human survival and mobility during extravehicular activities (EVAs).",
      "Its protective textile components must maintain suitable mechanical and environmental performance while remaining flexible enough to allow movement.",
    ],
    challengesHeading: "Some important challenges for spacesuit textile materials include:",
    challenges: [
      "Abrasion caused by lunar surface particles.",
      "Mechanical damage during repeated movement.",
      "Ultraviolet and radiation-related material degradation.",
      "Thermal exposure and temperature cycling.",
      "Dust accumulation and penetration through textile structures.",
      "Loss of flexibility or mechanical performance over time.",
    ],
    closingParagraphs: [
      "NASA research has examined abrasion and degradation of spacesuit fabrics and has investigated test procedures for evaluating protective materials for lunar exploration.",
      "These studies provide a scientific foundation for exploring advanced textile structures and functional surface treatments.",
      "This proposal focuses on a textile engineering approach: selecting suitable fabrics, modifying their surfaces and comparing their laboratory performance.",
    ],
  },
  background: {
    heading: "2. Background of the Research",
    introParagraphs: [
      "Traditional textile engineering has developed numerous materials and finishing technologies for protective clothing, industrial applications and extreme-environment performance.",
      "Some of these technologies may provide useful starting points for spacesuit-related material research.",
    ],
    materialsHeading: "High-performance textile materials",
    materials: [
      {
        name: "Aramid fibres",
        description:
          "Known for high strength-to-weight performance and use in protective applications.",
      },
      {
        name: "High-tenacity polyester",
        description:
          "Offers useful mechanical properties, dimensional stability and availability.",
      },
      {
        name: "High-tenacity nylon",
        description:
          "Offers toughness, flexibility and abrasion-related performance that can be evaluated for protective textile applications.",
      },
    ],
    materialsNote:
      "The suitability of each material for a specific spacesuit layer must be assessed experimentally. No single fibre is assumed to meet all spacesuit requirements.",
    treatmentsHeading: "3. Functional Surface Treatments",
    treatmentsIntro: "The study will investigate selected finishing technologies:",
    treatments: [
      "Polyurethane (PU)-based coating.",
      "Silicone-based coating.",
      "Antistatic functional finish.",
      "A selected combination of polymer coating and antistatic treatment.",
    ],
    treatmentsNote:
      "These finishes are proposed as laboratory research candidates. Their compatibility with the textile substrate, flexibility, adhesion, thermal behaviour and environmental stability must be verified.",
  },
  problemStatement: {
    heading: "4. Problem Statement",
    paragraphs: [
      "Spacesuit materials must maintain their protective performance under demanding environmental conditions. However, textile surfaces may experience abrasion, dust accumulation, coating damage and changes in mechanical properties.",
      "A conventional textile finish may improve one property while negatively affecting another. For example, a coating may reduce surface dust retention but also increase fabric stiffness or reduce air permeability.",
      "Therefore, it is important to investigate the balance between protective performance and textile flexibility.",
      "The central problem addressed by this research is:",
    ],
    centralProblem:
      "How can selected textile substrates and functional surface treatments be evaluated and compared to identify promising multifunctional materials for future spacesuit-related applications?",
  },
  researchAim: {
    heading: "5. Research Aim",
    text: "To develop and experimentally evaluate selected functional textile materials with improved protective characteristics for potential future spacesuit applications.",
  },
  researchObjectives: {
    heading: "6. Research Objectives",
    items: [
      "To select suitable high-performance textile substrates for laboratory investigation.",
      "To apply selected polymeric coatings and functional finishes to the fabrics.",
      "To evaluate the tensile strength and abrasion resistance of untreated and treated samples.",
      "To measure dust retention under a controlled laboratory procedure.",
      "To investigate changes in thermal resistance and fabric flexibility.",
      "To examine coating adhesion and durability after selected conditioning procedures.",
      "To compare the performance of treated and untreated textile samples.",
      "To identify promising material-treatment combinations for further research.",
    ],
  },
  researchQuestions: {
    heading: "7. Research Questions",
    items: [
      "How do different textile substrates respond to selected protective coatings?",
      "Does surface treatment change fabric tensile strength and abrasion resistance?",
      "Which treatment produces the lowest dust retention under the selected test conditions?",
      "How do the treatments affect fabric flexibility and thermal resistance?",
      "Is there a measurable trade-off between protective performance and textile comfort or flexibility?",
      "Which material-treatment combination offers the most balanced laboratory performance?",
    ],
  },
  researchHypotheses: {
    heading: "8. Research Hypotheses",
    items: [
      {
        code: "H1",
        statement:
          "Functional surface treatments will produce measurable differences in the tested physical and mechanical properties of the selected fabrics.",
      },
      {
        code: "H2",
        statement:
          "Dust retention will differ between untreated and treated textile surfaces under controlled exposure conditions.",
      },
      {
        code: "H3",
        statement:
          "Coating type and coating add-on will influence fabric flexibility and mechanical performance.",
      },
      {
        code: "H4",
        statement:
          "The best-performing material will depend on a balance of multiple properties rather than one individual test result.",
      },
    ],
    note: "These hypotheses will be evaluated using experimental data. They are not assumed to be true in advance.",
  },
  literatureReview: {
    heading: "9. Literature Review",
    subsections: [
      {
        id: "9.1",
        title: "9.1 Spacesuit fabric abrasion",
        body: "Gaier et al. (2009) investigated the abrasion of candidate spacesuit fabrics using simulated lunar dust. Their research highlights the importance of understanding how dust-related abrasion can affect spacesuit materials.",
      },
      {
        id: "9.2",
        title: "9.2 Degradation in the space environment",
        body: "Gaier et al. (2012) examined spacesuit fabric samples exposed to the low Earth orbit environment. The work demonstrates the importance of assessing changes in textile properties after environmental exposure. Gaier and de Groh (2018) further investigated the degradation of spacesuit fabrics exposed to low Earth orbit conditions.",
      },
      {
        id: "9.3",
        title: "9.3 Standardized spacesuit material testing",
        body: "Jones et al. (2023) discussed standardized methods for evaluating spacesuit glove materials, including abrasion-related testing. This work is relevant because it emphasizes controlled, repeatable testing when comparing candidate protective materials.",
      },
      {
        id: "9.4",
        title: "9.4 Research gap",
        body: [
          "Existing research provides important information about spacesuit fabric degradation, abrasion and material testing.",
          "However, this proposal focuses on a specific textile-engineering question: how selected commercially accessible textile substrates and functional finishes compare when evaluated together for mechanical performance, dust retention, thermal resistance and flexibility.",
          "The proposed study will provide a preliminary laboratory comparison. It will not claim to reproduce the full lunar environment or replace NASA qualification testing.",
        ],
      },
    ],
  },
  proposedMaterials: {
    heading: "10. Proposed Materials",
    intro:
      "The following materials are proposed, subject to laboratory availability and supplier specifications.",
    rows: [
      { material: "Aramid fabric", proposedRole: "High-performance protective substrate" },
      { material: "High-tenacity polyester", proposedRole: "Comparative synthetic substrate" },
      { material: "High-tenacity nylon", proposedRole: "Flexible comparative substrate" },
      { material: "Water-based PU finish", proposedRole: "Candidate protective coating" },
      { material: "Silicone-based finish", proposedRole: "Candidate flexible surface coating" },
      {
        material: "Antistatic finish",
        proposedRole: "Candidate for modifying surface electrical behaviour",
      },
      {
        material: "Commercial inert dust simulant",
        proposedRole: "Controlled laboratory dust exposure",
      },
    ] satisfies ProposedMaterial[],
    notes: [
      "The exact fabric construction, yarn count, GSM, thickness, weave and supplier information must be recorded before testing.",
      "A suitable dust simulant must be selected using its safety data sheet (SDS). Hazardous fine silica dust or uncontrolled powders must not be handled in an ordinary laboratory.",
    ],
  },
  experimentalDesign: {
    heading: "11. Experimental Design",
    sampleGroups: {
      subheading: "11.1 Sample groups",
      intro: "The study will compare untreated control fabrics with selected treated fabrics.",
      groups: [
        { group: "G1", condition: "Untreated fabric" },
        { group: "G2", condition: "PU-coated fabric" },
        { group: "G3", condition: "Silicone-coated fabric" },
        { group: "G4", condition: "Antistatic-treated fabric" },
        { group: "G5", condition: "Selected combined treatment" },
      ] satisfies SampleGroup[],
      notes: [
        "The same treatment system should be applied consistently to the selected fabric substrates.",
        "A pilot study will first confirm coating compatibility, application conditions and sample preparation procedures.",
      ],
    },
    samplePreparation: {
      subheading: "11.2 Sample preparation",
      steps: [
        "Select and identify the textile substrates.",
        "Cut samples according to the requirements of each test.",
        "Record initial GSM, thickness and dimensions.",
        "Condition the samples under controlled laboratory conditions.",
        "Apply the selected surface treatments.",
        "Dry or cure according to the coating supplier's technical instructions.",
        "Record final mass and coating add-on.",
        "Condition the samples again before testing.",
        "Prepare at least five independent specimens per fabric-treatment condition where feasible.",
      ],
      note: "Separate specimens should be prepared for destructive tests such as tensile and abrasion testing.",
    },
    coatingAddOn: {
      subheading: "11.3 Coating add-on calculation",
      intro: "The coating add-on percentage will be calculated as:",
      formula: "Coating add-on (%) = [(W₂ − W₁) / W₁] × 100",
      variables: [
        "W₁ = dry fabric mass before treatment.",
        "W₂ = dry fabric mass after treatment.",
      ],
      note: "The same conditioning and weighing procedure must be followed for all samples.",
    },
  },
  methodology: {
    heading: "12. Proposed Experimental Methodology",
    tests: [
      {
        id: "12.1",
        number: "12.1",
        title: "Tensile strength test",
        purpose: "To evaluate the breaking strength and elongation of the fabric.",
        method: [
          "Prepare specimens according to the selected test standard.",
          "Test warp and weft directions separately where applicable.",
          "Record breaking force and elongation at break.",
          "Compare untreated and treated samples.",
        ],
        output: "Breaking force (N) and elongation (%).",
      },
      {
        id: "12.2",
        number: "12.2",
        title: "Abrasion resistance test",
        purpose: "To examine the resistance of the fabric surface to repeated rubbing.",
        method: [
          "Use a suitable abrasion tester, such as a Martindale apparatus.",
          "Select the test pressure and endpoint according to the applicable standard.",
          "Record the number of cycles and any visible damage.",
          "Compare mass loss or other specified damage indicators.",
        ],
        output: "Abrasion cycles, mass loss (%) and visible damage observations.",
      },
      {
        id: "12.3",
        number: "12.3",
        title: "Dust retention test",
        purpose: "To compare the amount of dust retained on different textile surfaces.",
        method: [
          "Prepare equal-sized and conditioned specimens.",
          "Apply a controlled quantity of approved inert dust simulant.",
          "Use a defined exposure and removal procedure.",
          "Weigh samples before and after exposure and dust removal.",
          "Calculate the retained dust mass.",
        ],
        output: "Dust retention (mg/cm²).",
        note: "The dust particle type, particle-size distribution, exposure duration, applied mass and removal procedure must be reported. This is a comparative laboratory test, not a validated lunar dust simulation.",
      },
      {
        id: "12.4",
        number: "12.4",
        title: "Thermal resistance test",
        purpose: "To examine the thermal resistance of the selected textile samples.",
        method: [
          "Use an appropriate thermal resistance testing instrument.",
          "Follow the selected standard's specimen preparation and test conditions.",
          "Compare untreated and treated fabric performance.",
        ],
        output: "Thermal resistance, reported in the instrument's specified units.",
        note: "A single fabric layer cannot represent the thermal performance of a complete multilayer spacesuit assembly.",
      },
      {
        id: "12.5",
        number: "12.5",
        title: "Fabric flexibility and stiffness",
        purpose: "To identify whether coating application changes fabric flexibility.",
        method: [
          "Prepare specimens using the selected standard procedure.",
          "Measure bending length or stiffness.",
          "Compare the untreated and treated fabrics.",
        ],
        output: "Bending length or stiffness index.",
      },
      {
        id: "12.6",
        number: "12.6",
        title: "Surface electrical resistance",
        purpose: "To examine the electrical behaviour of antistatic-treated fabrics.",
        method: [
          "Use a suitable surface resistance meter.",
          "Control humidity and conditioning.",
          "Follow the instrument and applicable test procedure.",
        ],
        output: "Surface resistance (Ω).",
      },
      {
        id: "12.7",
        number: "12.7",
        title: "Coating durability",
        purpose:
          "To examine whether the coating remains attached after selected mechanical conditioning.",
        method: [
          "Inspect samples before and after abrasion or flexing.",
          "Record cracking, peeling, flaking and visible coating damage.",
          "If suitable equipment is available, use a defined adhesion test.",
        ],
        output:
          "Coating damage observations and adhesion-related measurements where applicable.",
      },
    ] satisfies TestMethodology[],
  },
  workflow: {
    heading: "13. Experimental Workflow",
    stages: [
      {
        stage: 1,
        label: "Stage 1",
        title: "Material selection",
        description: "Select textile substrates and coating systems.",
      },
      {
        stage: 2,
        label: "Stage 2",
        title: "Sample preparation",
        description: "Prepare and condition control and treated samples.",
      },
      {
        stage: 3,
        label: "Stage 3",
        title: "Surface modification",
        description: "Apply coating and functional finishes.",
      },
      {
        stage: 4,
        label: "Stage 4",
        title: "Laboratory testing",
        description: "Conduct mechanical, dust, thermal and surface tests.",
      },
      {
        stage: 5,
        label: "Stage 5",
        title: "Data collection",
        description: "Record all raw measurements and observations.",
      },
      {
        stage: 6,
        label: "Stage 6",
        title: "Statistical analysis",
        description: "Compare material-treatment groups.",
      },
      {
        stage: 7,
        label: "Stage 7",
        title: "Evaluation",
        description: "Identify promising combinations and research limitations.",
      },
    ] satisfies WorkflowStage[],
  },
  dataAnalysis: {
    heading: "14. Data Analysis Plan",
    intro:
      "The collected data will be organized in a spreadsheet and analysed using suitable statistical software.",
    methodsIntro: "The following statistical methods are proposed:",
    methods: [
      { name: "Mean", description: "To calculate the average measurement." },
      {
        name: "Standard deviation",
        description: "To evaluate variation between specimens.",
      },
      {
        name: "Percentage change",
        description: "To compare treated samples with controls.",
      },
      {
        name: "Analysis of Variance (ANOVA)",
        description: "To examine differences among groups where assumptions are satisfied.",
      },
      {
        name: "Post-hoc comparisons",
        description: "To identify which groups differ.",
      },
      {
        name: "Correlation analysis",
        description: "To investigate relationships between measured properties.",
      },
    ],
    significanceNote:
      "A significance level of 0.05 may be used where appropriate. Normality, independence and variance assumptions should be checked before selecting the statistical test.",
    improvementHeading: "Percentage improvement calculation",
    higherIsBetterLabel: "For a property where a higher value is desirable:",
    higherIsBetterFormula:
      "Percentage change (%) = [(Treated value − Control value) / Control value] × 100",
    lowerIsBetterLabel:
      "For a property where a lower value is desirable, such as dust retention:",
    lowerIsBetterFormula:
      "Percentage reduction (%) = [(Control value − Treated value) / Control value] × 100",
    interpretationNote:
      "The direction of improvement must always be interpreted according to the property being measured.",
  },
  dataTables: {
    heading: "15. Proposed Data Recording Tables",
    tableATitle: "Table A. Fabric characterization",
    tableARows: [
      {
        sampleId: "S1",
        fabricType: "Aramid",
        gsm: "To measure",
        thickness: "To measure",
        construction: "To record",
      },
      {
        sampleId: "S2",
        fabricType: "Polyester",
        gsm: "To measure",
        thickness: "To measure",
        construction: "To record",
      },
      {
        sampleId: "S3",
        fabricType: "Nylon",
        gsm: "To measure",
        thickness: "To measure",
        construction: "To record",
      },
    ] satisfies FabricCharacterizationRow[],
    tableBTitle: "Table B. Treatment details",
    tableBRows: [
      {
        sampleId: "T1",
        treatment: "Untreated",
        dryAddOn: "0",
        curingCondition: "Not applicable",
      },
      {
        sampleId: "T2",
        treatment: "PU",
        dryAddOn: "To measure",
        curingCondition: "To record",
      },
      {
        sampleId: "T3",
        treatment: "Silicone",
        dryAddOn: "To measure",
        curingCondition: "To record",
      },
      {
        sampleId: "T4",
        treatment: "Antistatic",
        dryAddOn: "To measure",
        curingCondition: "To record",
      },
      {
        sampleId: "T5",
        treatment: "Combined",
        dryAddOn: "To measure",
        curingCondition: "To record",
      },
    ] satisfies TreatmentDetailRow[],
  },
  expectedOutcomes: {
    heading: "16. Expected Outcomes",
    intro: "The research is expected to provide:",
    items: [
      "A comparative assessment of selected textile substrates.",
      "An understanding of how different coatings influence fabric properties.",
      "A measurement-based comparison of dust retention.",
      "Information about the relationship between coating application and flexibility.",
      "A preliminary evaluation of thermal resistance.",
      "Identification of promising material-treatment combinations for further investigation.",
    ],
    notes: [
      "The research may also identify trade-offs. For example, a treatment that improves one performance measure may negatively affect another.",
      "No particular treatment is assumed to be the best before the experiments are conducted.",
    ],
  },
  significance: {
    heading: "17. Research Significance",
    pillars: [
      {
        title: "Scientific significance",
        body: "The study will contribute laboratory observations about functional textile surfaces and protective material performance.",
      },
      {
        title: "Textile engineering significance",
        body: "It will connect textile finishing, fabric characterization, polymer coating and material testing with an emerging space-technology application.",
      },
      {
        title: "Educational significance",
        body: "The research can provide students with a practical example of how conventional textile engineering concepts may be applied to advanced materials research.",
      },
      {
        title: "Future technological significance",
        body: "The findings may help guide future studies of protective textile materials for planetary exploration. Further research and extensive qualification testing would be required before any real spacesuit application.",
      },
    ],
  },
  limitations: {
    heading: "18. Limitations",
    intro: "This study has several limitations:",
    items: [
      "Laboratory tests cannot reproduce the complete lunar environment.",
      "Commercial fabrics may differ from actual spacesuit material constructions.",
      "Commercial dust simulants do not perfectly reproduce lunar regolith.",
      "The study may not include vacuum, atomic oxygen or ionizing radiation exposure.",
      "Coating performance may change under environmental conditions not covered by this study.",
      "Limited equipment and sample availability may restrict the scope of testing.",
    ],
    closing:
      "Therefore, the results should be interpreted as preliminary laboratory evidence only.",
  },
  safetyEthics: {
    heading: "19. Safety and Research Ethics",
    items: [
      "Follow the laboratory's chemical handling and personal protective equipment procedures.",
      "Review the SDS of every coating chemical and dust simulant.",
      "Avoid uncontrolled exposure to fine dust and hazardous particles.",
      "Use appropriate ventilation and containment.",
      "Follow equipment operating instructions.",
      "Record raw data accurately and preserve unsuccessful or unexpected results.",
      "Do not fabricate measurements, citations or experimental outcomes.",
      "Do not claim NASA collaboration, approval or space qualification without formal evidence.",
    ],
  },
  timeline: {
    heading: "20. Proposed Research Timeline",
    items: [
      {
        id: "lit-review",
        activity: "Literature review",
        estimatedDuration: "3–4 weeks",
        startWeek: 1,
        spanWeeks: 4,
      },
      {
        id: "mat-selection",
        activity: "Material selection",
        estimatedDuration: "2 weeks",
        startWeek: 4,
        spanWeeks: 2,
      },
      {
        id: "pilot-exp",
        activity: "Pilot experiments",
        estimatedDuration: "2–3 weeks",
        startWeek: 6,
        spanWeeks: 3,
      },
      {
        id: "sample-prep",
        activity: "Sample preparation and coating",
        estimatedDuration: "3–4 weeks",
        startWeek: 8,
        spanWeeks: 4,
      },
      {
        id: "lab-testing",
        activity: "Laboratory testing",
        estimatedDuration: "5–7 weeks",
        startWeek: 11,
        spanWeeks: 7,
      },
      {
        id: "data-analysis",
        activity: "Data analysis",
        estimatedDuration: "3 weeks",
        startWeek: 17,
        spanWeeks: 3,
      },
      {
        id: "report-prep",
        activity: "Report preparation",
        estimatedDuration: "3 weeks",
        startWeek: 19,
        spanWeeks: 3,
      },
    ] satisfies TimelineItem[],
    note: "The timeline is indicative and depends on laboratory access, equipment availability and sample procurement.",
  },
  conclusion: {
    heading: "21. Conclusion",
    paragraphs: [
      "This proposal presents an experimental approach to investigating multifunctional textile materials for potential future spacesuit applications.",
      "By combining high-performance textile substrates with selected functional coatings, the study will examine how surface modification influences mechanical, thermal, dust-retention and flexibility-related properties.",
      "The research will use untreated control samples, controlled treatment procedures, repeatable laboratory testing and statistical analysis to evaluate the materials.",
      "The proposed work represents an initial step toward connecting textile engineering with advanced materials research for space exploration.",
      "Beyond Earth aims to encourage scientific curiosity, practical experimentation and interdisciplinary research in the field of space technology.",
    ],
  },
  futureDirections: {
    heading: "22. Future Research Directions",
    intro: "Further research may investigate:",
    items: [
      "Multilayer protective textile structures.",
      "Advanced thermal insulation systems.",
      "Smart textiles with embedded sensors.",
      "Electrostatic dust mitigation technologies.",
      "UV and radiation-resistant material systems.",
      "Cryogenic-temperature mechanical performance.",
      "Vacuum and atomic oxygen compatibility.",
      "Long-term coating durability.",
      "Flexible protective materials for spacesuit gloves.",
    ],
    closing: "These topics may form future Beyond Earth research projects.",
  },
  references: {
    heading: "23. References",
    items: [
      {
        number: 1,
        citation:
          "Gaier, J. R., Meador, M. A., Rogers, K. J., & Sheehy, B. H. (2009). Abrasion of candidate spacesuit fabrics by simulated lunar dust. NASA Technical Memorandum NASA/TM-2009-215800.",
        url: "https://ntrs.nasa.gov/citations/20090040698",
      },
      {
        number: 2,
        citation:
          "Gaier, J. R., et al. (2012). Degradation of spacesuit fabrics in low Earth orbit. NASA Technical Memorandum NASA/TM-2012-217682.",
        url: "https://ntrs.nasa.gov/citations/20120013873",
      },
      {
        number: 3,
        citation:
          "Gaier, J. R., & de Groh, K. K. (2018). Degradation of spacesuit fabrics exposed to low Earth orbit. NASA Technical Memorandum NASA/TM-2018-219923.",
        url: "https://ntrs.nasa.gov/citations/20180004672",
      },
      {
        number: 4,
        citation:
          "Jones, R. J., et al. (2023). Establishing standardized test methods for evaluating space suit gloves. International Conference on Environmental Systems, ICES-2023-37.",
        url: "https://ntrs.nasa.gov/citations/20230007447",
      },
      {
        number: 5,
        citation:
          "NASA Engineering and Safety Center. Advancing Human Spaceflight Safety.",
        url: "https://www.nasa.gov/centers-and-facilities/nesc/advancing-human-spaceflight-safety/",
      },
    ] satisfies ProposalReference[],
  },
  testingStandards: {
    heading: "24. Proposed Testing Standards",
    intro:
      "The following standards are candidates for selecting appropriate laboratory test methods. Their current editions, scope and applicability to the selected fabrics must be checked before use.",
    standards: [
      {
        code: "ISO 13934-1",
        description: "Textiles: Tensile properties of fabrics.",
      },
      {
        code: "ISO 12947-2",
        description:
          "Textiles: Determination of abrasion resistance by the Martindale method.",
      },
      {
        code: "ISO 11092",
        description:
          "Textiles: Physiological effects; measurement of thermal and water-vapour resistance.",
      },
      {
        code: "ASTM D1388",
        description: "Standard test method for stiffness of fabrics.",
      },
      {
        code: "Surface Resistance / Antistatic",
        description:
          "An appropriate surface resistance or antistatic textile test method selected according to the equipment and material.",
      },
    ],
    closing:
      "A standard should only be claimed as followed if its specified procedure is actually implemented.",
  },
} as const;
