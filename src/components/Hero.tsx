import { motion } from "motion/react";
import { Mail, FolderOpen } from "lucide-react";

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

export default function Hero({ setActiveTab }: HeroProps) {
  return (
    <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-6xl md:text-8xl font-black font-display leading-[1.1] mb-6">
          我叫 <span className="bg-[#FF6B81] px-4 inline-block transform -rotate-1">姚可望</span>
          <br />
          来自 <span className="bg-[#4A90E2] text-white px-4 inline-block transform rotate-1">陕西</span>
          <br />
          这是我的主页展示
        </h1>
        
        <p className="text-gray-600 text-lg max-w-md mb-10 leading-relaxed">
          在行政办公、教育教学与国际贸易领域拥有丰富实战经验的专业人士，致力于通过高效的执行力解决问题。
        </p>

        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => alert('联系方式：\n邮箱：2766394006@qq.com\n微信：Aspiration093')}
            className="neo-button bg-black text-white flex items-center gap-2"
          >
            <Mail size={20} />
            联系我
          </button>
          <button 
            onClick={() => setActiveTab("portfolio")}
            className="neo-button bg-white text-black flex items-center gap-2"
          >
            <FolderOpen size={20} />
            查看作品
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="relative"
      >
        <div className="neo-card bg-[#FFD93D] aspect-square relative flex items-center justify-center p-4 overflow-hidden">
          {/* User Portrait */}
          <div className="w-full h-full bg-gray-200 neo-border rounded-xl flex items-center justify-center relative overflow-hidden">
            <img 
              src="/portrait/portrait.jpg" 
              alt="姚可望" 
              className="absolute inset-0 w-full h-full object-cover" 
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.querySelector('span')!.style.display = 'block';
              }}
            />
            <span className="text-gray-400 font-bold hidden">请上传个人肖像 (portrait/portrait.jpg)</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
