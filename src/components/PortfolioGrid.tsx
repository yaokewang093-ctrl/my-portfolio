import { motion } from "motion/react";

const projects = [
  { 
    title: "节奏与灵魂", 
    category: "音乐", 
    color: "bg-[#FF6B81]",
    link: "https://v.douyin.com/gX03ML-BjrM/",
    prompt: "点击听我的业余作品"
  },
  { 
    title: "舌尖上的故事", 
    category: "美食", 
    color: "bg-[#4A90E2]",
    prompt: "左右滑动查看美食",
    images: [
      "/舌尖上的故事/微信图片_20260413131237.jpg",
      "/舌尖上的故事/微信图片_20260413131244.jpg",
      "/舌尖上的故事/微信图片_20260413131254.jpg",
      "/舌尖上的故事/微信图片_20260413131300.jpg",
      "/舌尖上的故事/微信图片_20260413131305.jpg"
    ]
  },
  { 
    title: "光影瞬间", 
    category: "摄影", 
    color: "bg-[#FFD93D]",
    prompt: "左右滑动查看摄影作品",
    images: [
      "/光影瞬间/微信图片_20260413132659.jpg",
      "/光影瞬间/微信图片_20260413132705.jpg",
      "/光影瞬间/微信图片_20260413132712.jpg",
      "/光影瞬间/微信图片_20260413132716.jpg",
      "/光影瞬间/微信图片_20260413132722.jpg",
      "/光影瞬间/微信图片_20260413132726.jpg"
    ]
  },
  { 
    title: "远方的足迹", 
    category: "旅行", 
    color: "bg-[#7B61FF]",
    prompt: "左右滑动查看照片",
    images: [
      "/远方的足迹/微信图片_20260413130741.jpg",
      "/远方的足迹/微信图片_20260413130749.jpg",
      "/远方的足迹/微信图片_20260413130759.jpg",
      "/远方的足迹/微信图片_20260413130807.jpg",
      "/远方的足迹/微信图片_20260413130813.jpg",
      "/远方的足迹/微信图片_20260413130818.jpg",
      "/远方的足迹/微信图片_20260413130822.jpg",
      "/远方的足迹/微信图片_20260413130826.jpg",
      "/远方的足迹/微信图片_20260413130831.jpg"
    ]
  },
  { 
    title: "灵感画布", 
    category: "艺术", 
    color: "bg-[#FF6B81]",
    prompt: "左右滑动查看艺术作品",
    images: [
      "/灵感画布/微信图片_20260413132204.jpg",
      "/灵感画布/微信图片_20260413132212.jpg",
      "/灵感画布/微信图片_20260413132218.jpg"
    ]
  },
  { 
    title: "墨香世界", 
    category: "阅读", 
    color: "bg-[#4A90E2]",
    isContact: true,
    prompt: "联系我了解更多"
  },
];

export default function PortfolioGrid() {
  return (
    <section className="py-40 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-black font-display mb-4">
          我的 <span className="bg-[#FFD93D] px-4 inline-block transform -rotate-1">作品</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          这里展示了我最喜欢的项目，从移动应用到复杂的网页控制面板。
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onClick={() => project.link && window.open(project.link, '_blank')}
            className={`neo-card group ${project.link ? 'cursor-pointer' : ''}`}
          >
            <div className={`${project.color} aspect-video border-b-2 border-black flex items-center justify-center p-8 transition-transform group-hover:scale-105`}>
               <div className="w-full h-full bg-white neo-border neo-shadow-sm rounded-xl flex items-center justify-center relative overflow-hidden">
                  {project.images ? (
                    <div className="relative w-full h-full group/slider">
                      <div className="w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth">
                        {project.images.map((img, i) => (
                          <div key={i} className="min-w-full h-full snap-center shrink-0">
                            <img 
                              src={img} 
                              alt={`${project.title} - ${i}`} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                      {/* Swipe Hint Overlay */}
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/slider:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <span className="bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-black neo-border">
                          {project.prompt}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 flex flex-col items-center gap-4 text-center">
                      <span className="font-black text-sm md:text-base text-black leading-tight">
                        {project.prompt}
                      </span>
                      {project.isContact && (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            alert('联系方式：\n邮箱：2766394006@qq.com\n微信：Aspiration093');
                          }}
                          className="neo-button bg-black text-white text-xs py-1 px-3"
                        >
                          获取联系方式
                        </button>
                      )}
                    </div>
                  )}
               </div>
            </div>
            <div className="p-6">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{project.category}</span>
              <h3 className="text-2xl font-black mt-1">{project.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
