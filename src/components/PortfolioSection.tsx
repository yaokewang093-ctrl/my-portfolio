import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface PortfolioSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function PortfolioSection({ setActiveTab }: PortfolioSectionProps) {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-black font-display mb-4">
          看看我的 <br />
          <span className="bg-[#FFD93D] px-4 inline-block transform -rotate-1">设计作品集</span>
        </h2>
      </div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="neo-card grid md:grid-cols-2 min-h-[400px]"
      >
        <div className="p-12 flex flex-col justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#7B61FF] rounded-lg flex items-center justify-center text-white font-bold">P</div>
            <span className="font-black text-2xl">摄影展</span>
          </div>
          
          <div className="inline-block bg-black text-white text-xs font-bold px-3 py-1 rounded-full w-fit">
            光影瞬间
          </div>

          <h3 className="text-3xl font-black">镜头下的世界：生活与色彩</h3>
          
          <p className="text-gray-600 leading-relaxed">
            通过镜头捕捉那些稍纵即逝的美好，每一张照片都是一段独特的故事，记录着生活的真实与情感。
          </p>

          <button 
            onClick={() => setActiveTab("portfolio")}
            className="flex items-center gap-2 font-bold hover:gap-4 transition-all"
          >
            查看案例详情 <ArrowRight size={20} />
          </button>
        </div>

        <div 
          onClick={() => setActiveTab("portfolio")}
          className="bg-[#7B61FF] flex items-center justify-center p-12 border-l-2 border-black cursor-pointer group/image"
        >
          <div className="w-full aspect-video bg-white neo-border neo-shadow rounded-xl flex items-center justify-center transition-transform group-hover/image:scale-105 relative">
             <div className="w-1/2 h-1/2 bg-[#7B61FF] rounded-lg neo-border flex items-center justify-center p-4 text-center">
                <span className="text-white font-black text-lg md:text-xl leading-tight">点击查看作品</span>
             </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
