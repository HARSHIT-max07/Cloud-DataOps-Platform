import {
  LayoutDashboard,
  Upload,
  Workflow,
  History,
  User,
  Settings,
  Database,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Upload Dataset", icon: Upload },
  { name: "Pipelines", icon: Workflow },
  { name: "History", icon: History },
  { name: "Profile", icon: User },
  { name: "Settings", icon: Settings },
];

function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-gray-950 border-r border-gray-800 flex flex-col">
      <div className="flex items-center gap-3 px-6 py-8 border-b border-gray-800">
        <Database className="text-blue-500" size={34} />

        <div>
          <h1 className="text-xl font-bold text-white">
            Cloud DataOps
          </h1>

          <p className="text-sm text-gray-400">
            Platform
          </p>
        </div>
      </div>

      <nav className="flex-1 mt-8 px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className="w-full flex items-center gap-4 px-4 py-3 mb-2 rounded-xl text-gray-300 hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-gray-800 px-6 py-5">
        <p className="text-sm text-gray-500">
          Version 1.0
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;