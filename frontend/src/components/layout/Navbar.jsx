import {
  Search,
  Bell,
  Settings,
  ChevronDown,
  User,
} from "lucide-react";

import Input from "../ui/Input";

function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-gray-800 bg-[#111827] px-6 py-4">
      {/* Left Section */}
      <div className="w-full max-w-md relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <Input
          placeholder="Search datasets, pipelines..."
          className="pl-10"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <button className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white">
          <Bell size={20} />
        </button>

        <button className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white">
          <Settings size={20} />
        </button>

        <div className="h-8 w-px bg-gray-700"></div>

        <button className="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-gray-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
            <User size={18} className="text-white" />
          </div>

          <div className="hidden text-left md:block">
            <p className="text-sm font-semibold text-white">
              Harshit
            </p>

            <p className="text-xs text-gray-400">
              Data Engineer
            </p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-gray-400 md:block"
          />
        </button>
      </div>
    </header>
  );
}

export default Navbar;