import { useState } from "react";
import api from "../services/api";

import Layout from "../components/layout/Layout";
import FileDropzone from "../components/upload/FileDropzone";
import FileInfo from "../components/upload/FileInfo";
import DatasetSummary from "../components/upload/DatasetSummary";

function UploadDataset() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = (file) => {
    setError("");

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setSelectedFile(null);
      setError("Only CSV files are allowed.");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setSelectedFile(null);
      setError("Maximum file size is 50 MB.");
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await api.post(
        "/api/v1/datasets/upload",
        formData
      );

      console.log(response.data);

      setAnalysis(response.data);

      setSelectedFile(null);

      alert("Dataset uploaded successfully!");


    } catch (error) {
      console.error(error);

      setError("Upload failed. Please try again.");

    } finally {
      setUploading(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-10">

        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-white">
            Upload Dataset
          </h1>

          <p className="text-gray-400">
            Upload CSV files to create datasets for your pipelines.
          </p>
        </div>

        <FileDropzone
          onFileSelect={handleFileSelect}
        />

        {error && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        {selectedFile && (
          <>
            <FileInfo file={selectedFile} />

            <button
              onClick={handleUpload}
              disabled={uploading}
              className={`w-full rounded-xl py-3 font-semibold text-white transition ${
                uploading
                  ? "cursor-not-allowed bg-gray-600"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {uploading
                ? "Uploading..."
                : "Upload Dataset"}
            </button>
          </>
        )}

        {analysis && (
            <DatasetSummary analysis={analysis} />
        )}

      </div>
    </Layout>
  );
}

export default UploadDataset;