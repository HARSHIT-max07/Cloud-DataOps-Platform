import { useRef } from "react";
import { UploadCloud } from "lucide-react";

function FileDropzone({ onFileSelect }) {
  const fileInputRef = useRef(null);

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    onFileSelect(file);
  };

  return (
    <div className="rounded-2xl border-2 border-dashed border-gray-700 bg-[#111827] p-12 text-center transition hover:border-blue-500">
      <div className="flex flex-col items-center gap-5">
        <div className="rounded-full bg-blue-500/10 p-5">
          <UploadCloud
            size={48}
            className="text-blue-500"
          />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Drag & Drop CSV Here
          </h2>

          <p className="mt-2 text-gray-400">
            or click below to browse your files
          </p>
        </div>

        <button
          onClick={handleBrowseClick}
          className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Browse Files
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="space-y-1 text-sm text-gray-500">
          <p>Supported Format: CSV</p>
          <p>Maximum File Size: 50 MB</p>
        </div>
      </div>
    </div>
  );
}

export default FileDropzone;