import "../styles/ContentDetailsModal.css";

export default function ContentDetailsModal({ content, onClose }) {

  const viewPdf = () => {
    window.open(
      `http://localhost:8081/api/pdf/view?key=${content.pdfKey}`,
      "_blank"
    );
  };

  const downloadPdf = () => {
    window.open(
      `http://localhost:8081/api/pdf/download?key=${content.pdfKey}`,
      "_blank"
    );
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <img
          src={content.imageUrl}
          alt={content.title}
        />

        <h2>{content.title}</h2>
        <p>{content.genre} • {content.type}</p>

        <div className="modal-actions">
          <button onClick={viewPdf}>View PDF</button>
          <button onClick={downloadPdf}>Download PDF</button>
        </div>
      </div>
    </div>
  );
}
