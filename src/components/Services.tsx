import { motion } from "motion/react";
import { BookOpen, Sparkles, MessageCircle } from "lucide-react";

const services = [
  {
    title: "英语家教",
    description: "提供专业、高效的英语家教服务，涵盖初高中课程，助力学生稳步提升语言能力。",
    icon: <BookOpen size={48} />,
    color: "bg-white"
  },
  {
    title: "AI搭建网站",
    description: "利用最先进的AI技术，为您快速构建美观、响应式的现代化网站，省时高效。",
    icon: <Sparkles size={48} />,
    color: "bg-[#F0F0F0]"
  },
  {
    title: "公众号运营",
    description: "提供公众号内容策划、文案排版及增长策略，全方位提升品牌影响力与粉丝互动。",
    icon: <MessageCircle size={48} />,
    color: "bg-[#F0F0F0]"
  }
];

export default function Services() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-black font-display mb-4">
          我提供的 <span className="bg-[#FF6B81] text-white px-4 inline-block transform -rotate-1">专业服务</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          致力于通过多领域的专业技能，为您或您的业务提供强有力的支持与价值。
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`neo-card p-8 flex flex-col gap-6 ${service.color}`}
          >
            <div className="w-24 h-24 neo-border rounded-2xl flex items-center justify-center bg-white">
              {service.icon}
            </div>
            <div>
              <h3 className="text-2xl font-black mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
