import ReactMarkdown from "react-markdown";
import jsPDF from "jspdf";

export default function ReportView({ report }) {
  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text(report, 10, 10);
    doc.save("report.pdf");
  };

  return (
    <div>
      <button onClick={downloadPDF} style={{ marginBottom: "10px" }}>
        Download PDF
      </button>

      <div style={{ background: "#f5f5f5", padding: "20px" }}>
        <ReactMarkdown>{report}</ReactMarkdown>
      </div>
    </div>
  );
}