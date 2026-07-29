import { Database, Workflow } from "lucide-react";
import Button from "../ui/Button";

function DashboardHeader() {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      {/* Left Section */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          Welcome to Cloud DataOps Platform
        </h1>

        <p className="mt-3 max-w-2xl text-gray-400">
          Build, monitor, and orchestrate modern data pipelines with confidence.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex flex-wrap gap-3">
        <Button className="flex items-center gap-2">
          <Database size={18} />
          Upload Dataset
        </Button>

        <Button variant="secondary" className="flex items-center gap-2">
          <Workflow size={18} />
          Create Pipeline
        </Button>
      </div>
    </div>
  );
}

export default DashboardHeader;