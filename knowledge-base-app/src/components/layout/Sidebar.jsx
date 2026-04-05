import React from "react";
import {
  Bot,
  Brain,
  LayoutGrid,
  Globe,
  Monitor,
  ListOrdered,
  Zap,
  Briefcase,
  PlayCircle,
  Shield,
  BookOpen,
  KeyRound,
  Users,
  Link,
  UserCog,
} from "lucide-react";

const NavSection = ({ title, items, activeItem }) => (
  <div className="mb-4">
    {title && (
      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-1">
        {title}
      </p>
    )}
    <ul>
      {items.map(({ label, icon: Icon }) => {
        const isActive = label === activeItem;
        return (
          <li key={label}>
            <button
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-[#EEF2FF] text-[#4F46E5] font-medium border-l-4 border-[#4F46E5]"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon
                size={16}
                className={isActive ? "text-[#4F46E5]" : "text-gray-400"}
              />
              <span>{label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  </div>
);

const myProjectsItems = [
  { label: "Agents", icon: Bot },
  { label: "AI Models", icon: Brain },
  { label: "Library", icon: LayoutGrid },
];

const orchestratorItems = [
  { label: "Published", icon: Globe },
  { label: "Machines", icon: Monitor },
  { label: "Queues", icon: ListOrdered },
  { label: "Triggers", icon: Zap },
  { label: "Jobs", icon: Briefcase },
  { label: "Executions", icon: PlayCircle },
  { label: "Vault", icon: Shield },
  { label: "Knowledge Base", icon: BookOpen },
  { label: "Key Store", icon: KeyRound },
];

const adminItems = [
  { label: "Tenant", icon: Users },
  { label: "Integrations", icon: Link },
  { label: "Control User", icon: UserCog },
];

const Sidebar = ({ activeItem = "Knowledge Base" }) => {
  return (
    <aside className="w-56 bg-white border-r border-gray-200 flex flex-col overflow-y-auto shrink-0">
      <nav className="p-3 flex-1">
        <NavSection
          title="My Projects"
          items={myProjectsItems}
          activeItem={activeItem}
        />
        <NavSection
          title="Orchestrator"
          items={orchestratorItems}
          activeItem={activeItem}
        />
        <NavSection title="Admin" items={adminItems} activeItem={activeItem} />
      </nav>
    </aside>
  );
};

export default Sidebar;
