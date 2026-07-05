import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";

function hex(h: string) {
  const n = parseInt(h.replace("#", ""), 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

const PURPLE = hex("#1A1530");
const GOLD = hex("#D4AF6A");
const WHITE = rgb(1, 1, 1);

export interface CertificateData {
  fullName: string;
  courseName: string;
  totalLessons: number;
  issuedDate: string; // e.g. "June 16, 2026"
  /** Course identity color (hex) — used for the accent dots. */
  courseColor: string;
  /** Unique certificate id (uuid). Printed on the PDF and publicly verifiable. */
  certificateId: string;
  /** Absolute URL of the public verification page for this certificate. */
  verifyUrl: string;
}

/** A4 landscape certificate. Standard PDF fonts keep it dependency-free. */
export async function generateCertificatePdf(
  data: CertificateData,
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const W = 842;
  const H = 595;
  const page: PDFPage = doc.addPage([W, H]);

  const serifBold = await doc.embedFont(StandardFonts.TimesRomanBold);
  const serif = await doc.embedFont(StandardFonts.TimesRoman);
  const sans = await doc.embedFont(StandardFonts.Helvetica);

  // Background + gold border frame
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: PURPLE });
  page.drawRectangle({
    x: 20,
    y: 20,
    width: W - 40,
    height: H - 40,
    borderColor: GOLD,
    borderWidth: 3,
  });

  const center = (
    text: string,
    y: number,
    font: PDFFont,
    size: number,
    color = WHITE,
    opacity = 1,
  ) => {
    const tw = font.widthOfTextAtSize(text, size);
    page.drawText(text, { x: (W - tw) / 2, y, size, font, color, opacity });
  };

  const divider = (y: number) =>
    page.drawLine({
      start: { x: (W - 200) / 2, y },
      end: { x: (W + 200) / 2, y },
      thickness: 1.5,
      color: GOLD,
    });

  center("MastermindAI", 505, serifBold, 32, GOLD);
  center("AI UNIVERSITY", 484, sans, 12, GOLD, 0.6);
  divider(468);

  center("Certificate of Completion", 428, serifBold, 24, WHITE);
  center("This certifies that", 398, sans, 14, WHITE, 0.6);
  center(data.fullName, 350, serifBold, 36, GOLD);
  center("has successfully completed", 312, sans, 14, WHITE, 0.6);
  center(data.courseName, 272, serif, 28, WHITE);
  center(
    `${data.totalLessons} lessons · MastermindAI Curriculum`,
    244,
    sans,
    12,
    WHITE,
    0.5,
  );

  divider(212);
  center(`Issued ${data.issuedDate}`, 184, sans, 12, WHITE, 0.5);

  // Decorative accents in the course's own identity color
  const dots = [0.35, 1, 0.35];
  const startX = W / 2 - ((dots.length - 1) * 20) / 2;
  dots.forEach((opacity, i) => {
    page.drawCircle({
      x: startX + i * 20,
      y: 130,
      size: 5,
      color: hex(data.courseColor),
      opacity,
    });
  });

  // Verification block — what makes this a checkable credential, not an image.
  center(`Certificate ID: ${data.certificateId}`, 92, sans, 10, WHITE, 0.55);
  center(`Verify at ${data.verifyUrl}`, 76, sans, 10, GOLD, 0.8);

  return doc.save();
}
