import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export function generatePDF(client, data) {
  const doc = new PDFDocument();
  const filePath = path.join("data", `${client}.pdf`);
  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(20).text("MN SERVICES", { align: "center" });
  doc.moveDown();

  doc.fontSize(14).text(`Client : ${client}`);
  doc.text(`Date : ${new Date(data.createdAt).toLocaleString()}`);
  doc.moveDown();

  data.answers.forEach((a, i) => {
    doc.text(`${i + 1}. ${a}`);
  });

  doc.end();
  return filePath;
}
