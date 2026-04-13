import { motion } from "motion/react";
import { User } from "lucide-react";

interface AboutSectionProps {
  setActiveTab: (tab: string) => void;
  showButton?: boolean;
  title?: React.ReactNode;
}

export default function AboutSection({ 
  setActiveTab, 
  showButton = true,
  title = <>谁在这些 <br /> <span className="bg-[#4A90E2] text-white px-4 inline-block transform rotate-1">精彩作品</span> 背后？</>
}: AboutSectionProps) {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="aspect-square rounded-full bg-[#FF6B81] neo-border neo-shadow-lg flex items-center justify-center overflow-hidden relative">
           {/* User Portrait */}
           <img 
             src="/portrait/portrait2.jpg" 
             alt="姚可望" 
             className="absolute inset-0 w-full h-full object-cover" 
             onError={(e) => {
               e.currentTarget.style.display = 'none';
               e.currentTarget.parentElement!.querySelector('div')!.style.display = 'flex';
             }}
           />
           <div className="w-full h-full bg-gray-200 hidden items-center justify-center">
              <span className="text-gray-400 font-bold text-center p-4">个人肖像<br/>(portrait/portrait2.jpg)</span>
           </div>
        </div>
      </motion.div>

      <div>
        <h2 className="text-4xl md:text-6xl font-black font-display mb-6">
          {title}
        </h2>
        
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          2024年毕业于陕西理工大学。我是一个多才多艺的专业人士，在政府行政、教育教学以及数字化运营领域都有着丰富的实践经验，致力于通过跨界能力创造价值。
        </p>

        <div className="space-y-6 mb-10">
          <div className="flex gap-4">
            <div className="w-6 h-6 bg-[#7B61FF] neo-border rounded-md shrink-0" />
            <div>
              <h4 className="font-black text-xl">行政与教学能力</h4>
              <p className="text-gray-600">具备政府行政协调能力，并在英语教育教学方面有扎实的实战经验。</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-6 h-6 bg-[#FF6B81] neo-border rounded-md shrink-0" />
            <div>
              <h4 className="font-black text-xl">数字化运营</h4>
              <p className="text-gray-600">熟练运用AI工具进行网站搭建与公众号运营，助力品牌数字化升级。</p>
            </div>
          </div>
        </div>

        {showButton && (
          <button 
            onClick={() => setActiveTab("about")}
            className="neo-button bg-black text-white flex items-center gap-2"
          >
            <User size={20} />
            更多关于我
          </button>
        )}
      </div>
    </section>
  );
}
