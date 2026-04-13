import { motion } from "motion/react";

const articles = [
  {
    title: "久在樊笼里，复得返自然",
    date: "2024年8月20日",
    category: "感悟",
    color: "bg-[#FFD93D]",
    link: "https://mp.weixin.qq.com/s/WwmIXiS0U-JiIzwyICVi3A"
  },
  {
    title: "在忠县任家镇的日子",
    date: "2024年8月11日",
    category: "感悟",
    color: "bg-[#4A90E2]",
    link: "https://mp.weixin.qq.com/s/zA718e-WedhRupxYuYkZOw"
  },
  {
    title: "读未被选择的路有感",
    date: "2023年11月20日",
    category: "感悟",
    color: "bg-[#FF6B81]",
    link: "https://mp.weixin.qq.com/s/egoEBeWLUx8gZ1sXo4XclA"
  }
];

export default function Articles() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-black font-display mb-4">
          最新 <span className="bg-[#7B61FF] text-white px-4 inline-block transform rotate-1">文章</span>
        </h2>
      </div>

      <div className="grid gap-6">
        {articles.map((article, index) => (
          <motion.div
            key={index}
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onClick={() => article.link && window.open(article.link, '_blank')}
            className={`neo-card p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:translate-x-2 transition-transform ${article.link ? 'cursor-pointer' : ''}`}
          >
            <div className="flex items-center gap-6">
              <div className={`w-16 h-16 ${article.color} neo-border rounded-xl shrink-0`} />
              <div>
                <div className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">{article.category} • {article.date}</div>
                <h3 className="text-2xl font-black">{article.title}</h3>
              </div>
            </div>
            <button className="neo-button bg-white text-black whitespace-nowrap">阅读文章</button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
