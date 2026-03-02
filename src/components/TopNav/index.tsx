import { Bell } from "lucide-react";
import Image from "next/image";

const TopNav = () => (
  <div className="flex justify-between items-center p-4 bg-white gap-0">
    <h1 className="font-medium text-gray-700">Dashboard</h1>

    <div className="flex items-center gap-4">
      <div className="bg-white p-2 rounded-full shadow-sm border border-gray-100">
        <Bell size={20} className="text-gray-600" />
      </div>
      <Image
        src="/api/placeholder/40/40"
        alt="Profile"
        width={40}
        height={40}
        className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
      />
    </div>
  </div>
);
export default TopNav;
