import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props { id: string; title: string; children: ReactNode }

const Section = ({ id, title, children }: Props) => (
  <section id={id} className="scroll-mt-24">
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>
      <div className="mt-5 sm:mt-6">{children}</div>
    </motion.div>
  </section>
);

export default Section;
