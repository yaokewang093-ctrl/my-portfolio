import { motion } from "motion/react";
import { Mail } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const tabs = [
    { id: "home", label: "首页" },
    { id: "about", label: "个人" },
    { id: "portfolio", label: "作品" },
  ];

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white neo-border neo-shadow-sm rounded-full px-4 py-2 flex items-center gap-6"
      >
        <div className="w-10 h-10 rounded-full border-4 border-black flex items-center justify-center font-black text-xl">
          O
        </div>
        
        <div className="flex items-center gap-4 md:gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`font-bold text-xs md:text-sm transition-colors hover:text-pink-500 ${
                activeTab === tab.id ? "text-pink-500" : "text-black"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => alert('联系方式：\n邮箱：2766394006@qq.com\n微信：Aspiration093')}
            className="bg-black text-white p-2 rounded-xl neo-shadow-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
          >
            <Mail size={20} />
          </button>
        </div>
      </motion.div>
    </nav>
  );
}
