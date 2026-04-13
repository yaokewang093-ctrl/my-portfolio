import { motion } from "motion/react";
import { Award, ShieldCheck } from "lucide-react";

const certificates = [
  {
    title: "高中英语教师资格证",
    issuer: "教育部",
    date: "2024",
    color: "bg-[#FF6B81]"
  },
  {
    title: "英语专业四级 (TEM-4)",
    issuer: "高校外语专业教学指导委员会",
    date: "2023",
    color: "bg-[#4A90E2]"
  },
  {
    title: "大学英语六级 (CET-6)",
    issuer: "教育部考试中心",
    date: "2023",
    color: "bg-[#FFD93D]"
  },
  {
    title: "国际人才英语考试 (ETIC) 初级",
    issuer: "中国外文局",
    date: "2023",
    color: "bg-[#7B61FF]"
  },
  {
    title: "普通话二级甲等",
    issuer: "国家语言文字工作委员会",
    date: "2021",
    color: "bg-[#FF6B81]"
  },
  {
    title: "C1 驾照",
    issuer: "公安部交通管理局",
    date: "2022",
    color: "bg-[#4A90E2]"
  }
];

export default function Certificates() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-16">
        <div className="w-12 h-12 bg-[#7B61FF] neo-border rounded-xl flex items-center justify-center text-white">
          <Award size={24} />
        </div>
        <h2 className="text-4xl md:text-5xl font-black font-display">
          持有 <span className="bg-[#FF6B81] text-white px-4 inline-block transform -rotate-1">证书</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="neo-card p-8 flex flex-col items-center text-center gap-6 hover:translate-y-[-10px] transition-transform"
          >
            <div className={`w-20 h-20 ${cert.color} neo-border rounded-full flex items-center justify-center text-white`}>
              <ShieldCheck size={40} />
            </div>
            <div>
              <h3 className="text-xl font-black mb-2">{cert.title}</h3>
              <p className="text-gray-500 font-bold">{cert.issuer}</p>
              <span className="text-xs text-gray-400 mt-2 block">{cert.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
