import React, { useState } from "react";
import {
  LayoutDashboard,
  Bot,
  ShoppingCart,
  Calendar,
  User,
  CheckSquare,
  FileText,
  Table2,
  File,
  Grid3X3,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

interface MenuItemProps {
  icon: React.ReactNode;
  label: string;
  isNew?: boolean;
  hasSubmenu?: boolean;
  isOpen?: boolean;
  onClick?: () => void;
}

const MenuItem = ({
  icon,
  label,
  isNew = false,
  hasSubmenu = false,
  isOpen = false,
  onClick,
}: MenuItemProps) => (
  <div
    onClick={onClick}
    className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 cursor-pointer rounded-lg transition-colors group"
  >
    <div className="flex items-center gap-3">
      <span className="text-gray-600 group-hover:text-gray-900">{icon}</span>

      <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
        {label}
      </span>

      {isNew && (
        <span className="px-2 py-0.5 text-xs font-medium text-emerald-600 bg-emerald-100 rounded-full">
          NEW
        </span>
      )}
    </div>

    {hasSubmenu && (
      <span className="text-gray-400">
        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </span>
    )}
  </div>
);

type MenuItemType = {
  id: string;
  icon: React.ReactNode;
  label: string;
  isNew?: boolean;
  hasSubmenu?: boolean;
};

export const Sidebar = () => {
  const [openMenus, setOpenMenus] = useState<Set<string>>(
    new Set(["dashboard"]),
  );

  const toggleMenu = (menu: string) => {
    const newOpenMenus = new Set(openMenus);

    if (newOpenMenus.has(menu)) {
      newOpenMenus.delete(menu);
    } else {
      newOpenMenus.add(menu);
    }

    setOpenMenus(newOpenMenus);
  };

  const menuItems: MenuItemType[] = [
    {
      id: "dashboard",
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
      hasSubmenu: true,
    },
    {
      id: "ai",
      icon: <Bot size={20} />,
      label: "AI Assistant",
      isNew: true,
      hasSubmenu: true,
    },
    {
      id: "ecommerce",
      icon: <ShoppingCart size={20} />,
      label: "E-commerce",
      hasSubmenu: true,
    },
    {
      id: "calendar",
      icon: <Calendar size={20} />,
      label: "Calendar",
    },
    {
      id: "profile",
      icon: <User size={20} />,
      label: "User Profile",
    },
    {
      id: "task",
      icon: <CheckSquare size={20} />,
      label: "Task",
      hasSubmenu: true,
    },
    {
      id: "forms",
      icon: <FileText size={20} />,
      label: "Forms",
      hasSubmenu: true,
    },
    {
      id: "tables",
      icon: <Table2 size={20} />,
      label: "Tables",
      hasSubmenu: true,
    },
    {
      id: "pages",
      icon: <File size={20} />,
      label: "Pages",
      hasSubmenu: true,
    },
    {
      id: "layouts",
      icon: <Grid3X3 size={20} />,
      label: "Layouts",
      isNew: true,
      hasSubmenu: true,
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 overflow-y-auto">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">DS-Admin</span>
        </div>
      </div>

      {/* Menu label */}
      <div className="px-4 py-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Menu
        </span>
      </div>

      {/* Menu list */}
      <nav className="px-3 space-y-1">
        {menuItems.map((item) => (
          <MenuItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            isNew={item.isNew}
            hasSubmenu={item.hasSubmenu}
            isOpen={openMenus.has(item.id)}
            onClick={item.hasSubmenu ? () => toggleMenu(item.id) : undefined}
          />
        ))}
      </nav>
    </aside>
  );
};
