import { describe, expect, it } from "vitest";
import {
  calculateCoatingAddOn,
  calculateDustRetentionMgPerCm2,
  calculatePercentageChange,
  calculatePercentageReduction,
  simulateCoatingTradeOff,
  simulateThermalInsulation,
} from "../calculations";
import {
  communityPostSchema,
  founderContactSchema,
  isSafeHttpUrl,
  isSafeStoragePath,
  isValidYoutubeVideoId,
  labObservationSchema,
  projectSubmissionSchema,
  sanitizeInternalPath,
  sanitizeUploadFileName,
  validateUploadFile,
  verifyFileMagicBytes,
} from "../validations";
import { ABOUT_CONTENT, HOME_CONTENT } from "@/data/about";
import { RESEARCH_PROPOSAL, SPACESUIT_LAYERS } from "@/data/proposal";
import { FOUNDER_CONTENT } from "@/data/founder";
import { NASA_CONNECT_CONTENT } from "@/data/nasa-connect";
import { LEARNING_MODULES, QUIZ_QUESTIONS } from "@/data/learning-lab";

describe("Research proposal formulas", () => {
  it("calculates coating add-on (%) per Section 11.3", () => {
    expect(calculateCoatingAddOn(4.0, 4.48)).toBe(12);
    expect(calculateCoatingAddOn(5.0, 5.0)).toBe(0);
    expect(() => calculateCoatingAddOn(0, 5)).toThrow();
  });

  it("calculates percentage change and percentage reduction per Section 14", () => {
    expect(calculatePercentageChange(100, 125)).toBe(25);
    expect(calculatePercentageReduction(2.0, 1.2)).toBe(40);
    expect(() => calculatePercentageChange(0, 10)).toThrow();
  });

  it("calculates dust retention mg/cm2 safely", () => {
    expect(calculateDustRetentionMgPerCm2(1000, 1012.5, 25)).toBe(0.5);
    expect(calculateDustRetentionMgPerCm2(1000, 999, 10)).toBe(0);
    expect(() => calculateDustRetentionMgPerCm2(10, 12, 0)).toThrow();
  });
});

describe("Educational simulation models", () => {
  it("reflects coating stiffness vs dust-rejection trade-off", () => {
    const untreated = simulateCoatingTradeOff("aramid", "untreated", 0);
    const pu = simulateCoatingTradeOff("aramid", "pu", 15);
    expect(pu.dustRejectionIndex).toBeGreaterThan(untreated.dustRejectionIndex);
    expect(pu.flexibilityIndex).toBeLessThan(untreated.flexibilityIndex);
  });

  it("shows MLI reduces radiative flux in thermal simulation", () => {
    const zeroMli = simulateThermalInsulation({
      environment: "lunar_night",
      thicknessMm: 2,
      trappedAirRatio: 0.5,
      mliLayers: 0,
    });
    const sevenMli = simulateThermalInsulation({
      environment: "lunar_night",
      thicknessMm: 2,
      trappedAirRatio: 0.5,
      mliLayers: 7,
    });
    expect(sevenMli.effectiveRValue).toBeGreaterThan(zeroMli.effectiveRValue);
    expect(sevenMli.estimatedHeatFluxWPerM2).toBeLessThan(
      zeroMli.estimatedHeatFluxWPerM2
    );
  });
});

describe("Input validation schemas", () => {
  it("accepts valid project submission and rejects short descriptions", () => {
    const valid = projectSubmissionSchema.safeParse({
      projectTitle: "PU-Coated Aramid Abrasion Pilot",
      submitterName: "Research Student",
      institution: "BUTEX",
      category: "Textile Research Projects",
      description:
        "Comparing Martindale abrasion resistance across PU-coated and untreated woven aramid samples.",
    });
    expect(valid.success).toBe(true);

    const invalid = projectSubmissionSchema.safeParse({
      projectTitle: "AB",
      submitterName: "R",
      institution: "B",
      category: "Invalid",
      description: "Too short",
    });
    expect(invalid.success).toBe(false);
  });

  it("validates founder contact and community posts", () => {
    expect(
      founderContactSchema.safeParse({
        senderName: "Alex Mercer",
        senderEmail: "alex@university.edu",
        organization: "Aerospace Materials Dept",
        subject: "Collaboration Inquiry",
        message: "Interested in discussing textile abrasion testing methodologies.",
      }).success
    ).toBe(true);

    expect(
      communityPostSchema.safeParse({
        spaceScope: "nasa_connect",
        postType: "ask_scientist",
        authorName: "Nadia",
        title: "Atomic oxygen test duration",
        body: "How are sample thicknesses standardized prior to MISSE exposure trays?",
        consentToForwardNasa: true,
      }).success
    ).toBe(true);
  });

  it("rejects non-finite and out-of-range lab observation masses", () => {
    expect(
      labObservationSchema.safeParse({
        experimentSlug: "coating-tradeoff",
        substrate: "S1 · Aramid Fabric",
        treatment: "G1 · Untreated Control",
        w1Grams: Number.POSITIVE_INFINITY,
        w2Grams: 4.2,
      }).success
    ).toBe(false);

    expect(
      labObservationSchema.safeParse({
        experimentSlug: "coating-tradeoff",
        substrate: "S1 · Aramid Fabric",
        treatment: "G1 · Untreated Control",
        w1Grams: 4.0,
        w2Grams: 999999,
      }).success
    ).toBe(false);
  });
});

describe("Security hardening helpers", () => {
  it("blocks open redirect bypasses while preserving safe internal paths", () => {
    expect(sanitizeInternalPath("/virtual-lab")).toBe("/virtual-lab");
    expect(sanitizeInternalPath("/research?tab=2#layer-explorer")).toBe(
      "/research?tab=2#layer-explorer"
    );
    expect(sanitizeInternalPath("//evil.com")).toBe("/virtual-lab");
    expect(sanitizeInternalPath("/\\evil.com")).toBe("/virtual-lab");
    expect(sanitizeInternalPath("/%5cevil.com")).toBe("/virtual-lab");
    expect(sanitizeInternalPath("/%2f%2fevil.com")).toBe("/virtual-lab");
    expect(sanitizeInternalPath("https://evil.com")).toBe("/virtual-lab");
    expect(sanitizeInternalPath("javascript:alert(1)")).toBe("/virtual-lab");
    expect(sanitizeInternalPath("/admin\r\nSet-Cookie: a=1")).toBe("/virtual-lab");
    expect(sanitizeInternalPath(null)).toBe("/virtual-lab");
  });

  it("validates YouTube IDs, URLs, and storage paths strictly", () => {
    expect(isValidYoutubeVideoId("VRpHuznm0j0")).toBe(true);
    expect(isValidYoutubeVideoId("reuwxxFVM1c?autoplay=1")).toBe(false);
    expect(isValidYoutubeVideoId("../../embed/bad")).toBe(false);

    expect(isSafeHttpUrl("https://www.youtube.com/watch?v=VRpHuznm0j0")).toBe(true);
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("data:text/html,<script>alert(1)</script>")).toBe(false);

    expect(isSafeStoragePath("user-123/abc-report.pdf")).toBe(true);
    expect(isSafeStoragePath("../secret.pdf")).toBe(false);
    expect(isSafeStoragePath("/etc/passwd")).toBe(false);
    expect(isSafeStoragePath("user-123\\evil.pdf")).toBe(false);
  });

  it("sanitizes upload filenames and rejects empty, mismatched, or spoofed files", async () => {
    expect(sanitizeUploadFileName("../../evil<script>.pdf")).toBe("_._evil_script_.pdf");
    expect(sanitizeUploadFileName("...hidden.png")).toBe("hidden.png");

    const emptyPdf = new File([], "empty.pdf", { type: "application/pdf" });
    expect(validateUploadFile(emptyPdf)).toMatch(/empty/i);

    const mismatched = new File(["hello"], "evil.html", { type: "image/png" });
    expect(validateUploadFile(mismatched)).toMatch(/extension/i);

    const validPdf = new File([new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31])], "report.pdf", {
      type: "application/pdf",
    });
    expect(validateUploadFile(validPdf)).toBeNull();
    expect(await verifyFileMagicBytes(validPdf)).toBeNull();

    const spoofedPng = new File(["<svg onload=alert(1)>"], "fake.png", {
      type: "image/png",
    });
    expect(validateUploadFile(spoofedPng)).toBeNull();
    expect(await verifyFileMagicBytes(spoofedPng)).toMatch(/not a valid PNG/i);

    const validPng = new File(
      [new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00])],
      "chart.png",
      { type: "image/png" }
    );
    expect(await verifyFileMagicBytes(validPng)).toBeNull();

    const validWebp = new File(
      [
        new Uint8Array([
          0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
        ]),
      ],
      "photo.webp",
      { type: "image/webp" }
    );
    expect(await verifyFileMagicBytes(validWebp)).toBeNull();
  });
});

describe("Content integrity and strict rules", () => {
  const serializedAll = JSON.stringify({
    HOME_CONTENT,
    ABOUT_CONTENT,
    RESEARCH_PROPOSAL,
    SPACESUIT_LAYERS,
    FOUNDER_CONTENT,
    NASA_CONNECT_CONTENT,
    LEARNING_MODULES,
    QUIZ_QUESTIONS,
  });

  it("never uses the legacy name BEYOND FIBERS anywhere", () => {
    expect(serializedAll).not.toMatch(/BEYOND\s+FIBERS/i);
  });

  it("does not display Bangla build instructions as page content", () => {
    expect(serializedAll).not.toMatch(/[\u0980-\u09FF]/);
  });

  it("describes founder as a B.Sc. student rather than a graduate", () => {
    expect(ABOUT_CONTENT.story.paragraphs.join(" ")).not.toMatch(
      /Textile Engineering graduate/i
    );
    expect(ABOUT_CONTENT.story.paragraphs.join(" ")).toMatch(
      /currently pursuing B\.Sc\./i
    );
    expect(FOUNDER_CONTENT.academicBackground[0].value).toMatch(
      /currently pursuing/i
    );
  });

  it("includes both requested YouTube videos and updated founder contact info", () => {
    expect(HOME_CONTENT.primaryVideo.embedUrl).toBe(
      "https://www.youtube.com/embed/VRpHuznm0j0"
    );
    expect(HOME_CONTENT.secondaryVideo.embedUrl).toBe(
      "https://www.youtube.com/embed/reuwxxFVM1c"
    );
    expect(FOUNDER_CONTENT.email).toBe("samiaislam6770@gmail.com");
    expect(FOUNDER_CONTENT.phone).toBe("01315014430");
    expect(FOUNDER_CONTENT.linkedinUrl).toBe(
      "https://www.linkedin.com/in/samia-islam-59900b38a"
    );
    expect(
      QUIZ_QUESTIONS.some((q) => q.category === "Scientific Challenges")
    ).toBe(true);
  });

  it("uses only verified nasa.gov domains for NASA Glenn Connect entries", () => {
    for (const researcher of NASA_CONNECT_CONTENT.researchers) {
      expect(researcher.email).toMatch(/@(?:mail\.)?nasa\.gov$/i);
      expect(new URL(researcher.officialPageUrl).hostname).toMatch(
        /nasa\.gov$/i
      );
      for (const pub of researcher.publications) {
        expect(new URL(pub.url).hostname).toMatch(/nasa\.gov$/i);
      }
    }
  });
});
