import { useState, useRef } from "react";

export default function App() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const dialogRef = useRef(null);

  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  const maxSize = 2 * 1024 * 1024; // 2MB

  const showDialog = (msg) => {
    setMessage(msg);
    dialogRef.current?.showModal();
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      if (!allowedTypes.includes(selectedFile.type)) {
        setFile(null);
        showDialog("❌ Only PDF and Word files are allowed.");
        return;
      }
      if (selectedFile.size > maxSize) {
        setFile(null);
        showDialog("❌ File size exceeds 2MB.");
        return;
      }
      setFile(selectedFile);
      showDialog("✅ File is valid and ready for upload.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      showDialog("⚠️ No file selected or file is invalid.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      showDialog(result.message);
    } catch (error) {
      showDialog("❌ Error uploading file.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">Upload Your Resume</h2>
        <input type="file" onChange={handleFileChange} className="mb-4" />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Upload
        </button>
      </form>

      {/* Simple centered dialog */}
      <dialog
        ref={dialogRef}
        className="rounded-lg p-6 shadow-lg text-center w-80 
                   fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <p className="mb-4">{message}</p>
        <form method="dialog">
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            OK
          </button>
        </form>
      </dialog>
    </div>
  );
}
