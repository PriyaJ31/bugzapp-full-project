import jsPDF from "jspdf";

export const exportReportPdf = (report) => {
  const doc = new jsPDF();

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  const maxLineWidth = pageWidth - margin * 2;

  let y = 20;

  const addTitle = (text) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    const lines = doc.splitTextToSize(text, maxLineWidth);
    doc.text(lines, margin, y);
    y += lines.length * 9 + 6;
  };

  const addSection = (label, value) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(label, margin, y);
    y += 7;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const cleanValue = value || "N/A";
    const lines = doc.splitTextToSize(String(cleanValue), maxLineWidth);

    if (y + lines.length * 7 > 280) {
      doc.addPage();
      y = 20;
    }

    doc.text(lines, margin, y);
    y += lines.length * 7 + 8;
  };

  addTitle(`BugZapp Report #${report.id}`);

  addSection("Title", report.title);
  addSection("Severity", report.severity);
  addSection("Status", report.status);
  addSection("Category", report.category);
  addSection("Reporter", report.reporter_name || report.reporter_email || "N/A");
  addSection("Upvotes", report.upvote_count ?? 0);
  addSection("Description", report.description);
  addSection("Reproduction Steps", report.reproduction_steps);

  doc.save(`bugzapp-report-${report.id}.pdf`);
};