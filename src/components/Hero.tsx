import { motion } from 'framer-motion';
import { Github, GraduationCap, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO, QUOTE, RESEARCH } from '../constants';

const CONTACTS = [
  { icon: Mail, label: PERSONAL_INFO.email, name: 'Email', href: `mailto:${PERSONAL_INFO.email}` },
  { icon: Phone, label: PERSONAL_INFO.phone, name: 'Phone', href: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}` },
  { icon: Github, label: 'GitHub', name: 'GitHub', href: PERSONAL_INFO.github },
  { icon: Linkedin, label: 'LinkedIn', name: 'LinkedIn', href: PERSONAL_INFO.linkedin },
];

const Hero = () => (
  <section id="profile" className="scroll-mt-24">
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 sm:gap-x-10"
    >
      <div className="aspect-square w-[30vw] max-w-40 overflow-hidden rounded-full border-4 border-neutral-800 shadow-2xl sm:row-span-2 sm:w-44 sm:max-w-none">
        <img
          src={PERSONAL_INFO.avatar}
          alt={PERSONAL_INFO.name}
          className="h-full w-full origin-[62%_37%] scale-[1.42] object-cover"
        />
      </div>
      <div>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight max-[359px]:text-2xl lg:text-4xl">
          <span className="whitespace-nowrap">{PERSONAL_INFO.name}</span>{' '}
          <span className="whitespace-nowrap text-slate-400 dark:text-neutral-500">({PERSONAL_INFO.nickname})</span>
        </h1>
        <p className="mt-1.5 font-bold text-blue-600 dark:text-blue-400 sm:text-lg">
          {PERSONAL_INFO.role} at {PERSONAL_INFO.company}
        </p>
      </div>
      {/* On phones this sits below the photo at full width. From sm up it stays in the text column. */}
      <div className="col-span-2 sm:col-span-1">
        <figure className="mt-5 sm:mt-3 text-sm text-slate-600 dark:text-neutral-400">
          <blockquote className="inline italic">“{QUOTE.text}”</blockquote>{' '}
          <figcaption className="inline whitespace-nowrap font-medium">({QUOTE.author})</figcaption>
        </figure>
        <ul className="muted mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-medium">
          <li className="flex items-center gap-2">
            <GraduationCap size={17} className="-mt-0.5 shrink-0" aria-hidden="true" /> {EDUCATION.degree}, {EDUCATION.school}
          </li>
          <li className="flex items-center gap-2">
            <MapPin size={16} className="shrink-0" aria-hidden="true" /> {PERSONAL_INFO.location}
          </li>
        </ul>
        <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-medium sm:grid sm:grid-cols-[auto_auto] sm:justify-start sm:gap-x-8" aria-label="Contact">
          {CONTACTS.map(({ icon: Icon, label, name, href }) => (
            <li key={name}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label === name ? undefined : `${name}: ${label}`}
                className="flex items-center gap-2 text-slate-700 underline-offset-4 hover:text-blue-600 hover:underline dark:text-neutral-200 dark:hover:text-blue-400"
              >
                <Icon size={16} className="shrink-0" aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>

    <div className="rich justified mt-10 sm:mt-12 space-y-4 text-[15px] leading-relaxed text-stone-600 sm:text-base dark:text-neutral-400">
      {PERSONAL_INFO.about.map((paragraph) => (
        <p key={paragraph} dangerouslySetInnerHTML={{ __html: paragraph }} />
      ))}
      <h2 className="pt-4 text-xl font-extrabold text-slate-900 dark:text-white">Research Interests</h2>
      <p>
        <span className="font-semibold text-stone-900 dark:text-white">{RESEARCH.aim}</span> {RESEARCH.overview}
      </p>
    </div>
  </section>
);

export default Hero;
