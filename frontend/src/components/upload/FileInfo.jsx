import Card from "../ui/Card";
import { FileText } from "lucide-react";

function formatFileSize(bytes) {
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function FileInfo({ file }) {
  return (
    <Card>
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-blue-500/10 p-4">
          <FileText
            size={28}
            className="text-blue-500"
          />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white">
            {file.name}
          </h3>

          <p className="text-gray-400">
            {formatFileSize(file.size)}
          </p>

          <p className="text-green-400">
            Ready to Upload
          </p>
        </div>
      </div>
    </Card>
  );
}

export default FileInfo;