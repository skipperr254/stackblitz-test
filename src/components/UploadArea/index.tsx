import { useCallback } from 'react';
import './main.css';

interface UploadAreaProps {
  onUpload: (file: File) => void;
}

export default function UploadArea({ onUpload }: UploadAreaProps) {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (file.type === 'application/pdf') {
          onUpload(file);
        }
      }
    },
    [onUpload]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      onUpload(file);
    }
  };

  return (
    <div
      className={styles.uploadArea}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <div className={styles.uploadContent}>
        <svg className={styles.uploadIcon} viewBox="0 0 24 24">
          <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
        </svg>
        <h2>Upload PDF Statement</h2>
        <p>Drag & drop your file here, or click to browse</p>
        <input
          type="file"
          id="file-upload"
          accept="application/pdf"
          onChange={handleChange}
          className={styles.fileInput}
        />
        <label htmlFor="file-upload" className={styles.uploadButton}>
          Select File
        </label>
      </div>
      <div className={styles.supportedInstitutions}>
        <p>Supported Institutions:</p>
        <div className={styles.institutionLogos}>
          {/* These would be actual logos in production */}
          <span>Chase</span>
          <span>Bank of America</span>
          <span>MTN</span>
          <span>PayPal</span>
        </div>
      </div>
    </div>
  );
}
