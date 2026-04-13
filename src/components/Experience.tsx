import { motion } from "motion/react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "陕西米科电子科技有限公司",
    role: "外贸员实习生",
    period: "2024. 09 - 2024. 12",
    description: "负责通过社媒（LinkedIn/Facebook/Google）、邮件开发新客户，建立长期合作关系，复购率稳定提升。处理询盘、报价，整理客户资料与业务台账。跟进订单生产进度，核对出货信息，协助报关、结汇及售后问题处理。"
  },
  {
    company: "重庆市忠县任家镇人民政府",
    role: "办公室职员",
    period: "2024. 08 - 2025. 08",
    description: "负责政府各科室协调运转，办公用品与食堂采购统计，收发文件，资料归档，会议纪要，报表统计，台账更新，差旅费用报销，联系协调公车，完成上级交办的其他工作等。"
  },
  {
    company: "汉中市汉台思源实验学校",
    role: "实习英语教师",
    period: "2023. 09 - 2023. 12",
    description: "承担初中部英语学科教学实习任务。负责编写详尽教案、独立进行课堂教学、批改学生作业及组织课后辅导。积极参与教研组会议，协助组织校园英语竞赛，有效激发了学生的学习热情。"
  }
];

export default function Experience() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-16">
        <div className="w-12 h-12 bg-[#FFD93D] neo-border rounded-xl flex items-center justify-center">
          <Briefcase size={24} />
        </div>
        <h2 className="text-4xl md:text-5xl font-black font-display">
          工作 <span className="bg-[#4A90E2] text-white px-4 inline-block transform rotate-1">经历</span>
        </h2>
      </div>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="neo-card p-8 grid md:grid-cols-[250px_1fr] gap-8 hover:translate-x-2 transition-transform"
          >
            <div>
              <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">{exp.period}</span>
              <h3 className="text-2xl font-black mt-2">{exp.company}</h3>
            </div>
            <div>
              <h4 className="text-xl font-bold text-[#FF6B81] mb-4">{exp.role}</h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
