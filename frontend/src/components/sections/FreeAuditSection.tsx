import { motion, Variants } from "framer-motion";
import { BarChart2, ShieldCheck, Zap } from "lucide-react";
import { staggerContainer } from "../../animations/variants";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function FreeAuditSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      className="relative overflow-hidden bg-gradient-to-br from-[#071124] via-[#071223] to-[#07182b] text-white py-20"
    >
      <div className="absolute -left-32 -top-24 w-96 h-96 bg-gradient-to-tr from-[#7C3AED]/20 via-[#F472B6]/10 to-transparent rounded-full filter blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute -right-40 bottom-0 w-96 h-96 bg-gradient-to-bl from-[#EC4899]/10 via-[#7C3AED]/10 to-transparent rounded-full filter blur-2xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div variants={itemVariants} className="text-center max-w-4xl mx-auto mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">Get a Free Website Audit</h2>
          <p className="mt-4 text-white-300 text-lg md:text-xl">
            Instantly evaluate your site's SEO, performance and security — receive a clear, prioritized
            report with quick wins and technical fixes to increase visibility and conversions.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {[{
            Icon: BarChart2,
            title: 'SEO Health',
            desc: 'Meta tags, schema, indexability and keyword signals. Prioritised fixes for higher visibility.',
            note: 'Actionable fixes & priorities',
          },{
            Icon: ShieldCheck,
            title: 'Performance & Security',
            desc: 'Core Web Vitals, load times and basic security checks to keep users and crawlers happy.',
            note: 'Speed & safety recommendations',
          },{
            Icon: Zap,
            title: 'Conversion Signals',
            desc: 'CTAs, layouts and form UX improvements to boost lead capture and reduce friction.',
            note: 'Quick wins for higher conversion',
          }].map((c, i) => (
            <motion.article
              key={c.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white/6 border border-white/8 backdrop-blur-sm rounded-2xl p-6 flex flex-col gap-4 h-full"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-[#F472B6] to-[#7C3AED] text-white inline-flex">
                  <c.Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold">{c.title}</h3>
              </div>

              <p className="text-white-200 text-sm md:text-base flex-1">{c.desc}</p>

              <div className="text-sm text-white-100 font-medium">{c.note}</div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="mt-8 text-center">
          <motion.a
            href="https://freeaudit.thebot.agency/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-4 bg-gradient-to-r from-[#F472B6] to-[#7C3AED] text-[#1E0A3C] px-10 py-3.5 rounded-full font-semibold shadow-2xl"
          >
            Get Your Free Audit
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default FreeAuditSection;
