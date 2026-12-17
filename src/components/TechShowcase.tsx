import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ClipReveal, TiltCard } from './motion/MotionKit';
import { TechScene, type SceneName } from './techScenes';

interface Tech {
  name: string;
  /** file name in public/tech-icons, without .svg */
  icon: string;
}

const ROW_ONE: Tech[] = [
  { name: 'Python', icon: 'python' },
  { name: 'Java', icon: 'java' },
  { name: 'React', icon: 'react' },
  { name: 'Docker', icon: 'docker' },
  { name: 'MySQL', icon: 'mysql' },
  { name: 'TensorFlow', icon: 'tensorflow' },
  { name: 'HTML5', icon: 'html5' },
  { name: 'Spring', icon: 'spring' },
  { name: 'Google Cloud', icon: 'googlecloud' },
  { name: 'Pandas', icon: 'pandas' },
  { name: 'Flutter', icon: 'flutter' },
  { name: 'Apache Spark', icon: 'apachespark' },
  { name: 'GitHub', icon: 'github' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'Jupyter', icon: 'jupyter' },
  { name: 'Hibernate', icon: 'hibernate' },
  { name: 'Azure SQL', icon: 'azuresqldatabase' },
  { name: 'OpenCV', icon: 'opencv' },
  { name: 'Gradle', icon: 'gradle' },
];

// linux.svg is left out on purpose: at 194 kB it outweighs all the others combined.
const ROW_TWO: Tech[] = [
  { name: 'AWS', icon: 'amazonwebservices' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Git', icon: 'git' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'PyTorch', icon: 'pytorch' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'Kubernetes', icon: 'kubernetes' },
  { name: 'CSS3', icon: 'css3' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'NumPy', icon: 'numpy' },
  { name: 'Azure', icon: 'azure' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Django', icon: 'django' },
  { name: 'Apache Kafka', icon: 'apachekafka' },
  { name: 'scikit-learn', icon: 'scikitlearn' },
  { name: 'Airflow', icon: 'apacheairflow' },
  { name: 'Flask', icon: 'flask' },
  { name: 'Matplotlib', icon: 'matplotlib' },
  { name: 'Maven', icon: 'maven' },
];

interface Story {
  field: string;
  example: string;
  plain: string;
  scene: SceneName;
  tools: Tech[];
}

/**
 * One card per course area. The examples explain the kind of technology only:
 * keep them generic, never implying Vertex built a product or naming one.
 */
const STORIES: Story[] = [
  {
    field: 'Artificial Intelligence',
    example: 'Your phone recognising faces in photos',
    plain: 'We show a computer many examples until it learns to spot the pattern by itself.',
    scene: 'face',
    tools: [
      { name: 'Python', icon: 'python' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'PyTorch', icon: 'pytorch' },
    ],
  },
  {
    field: 'Business Software',
    example: 'Paying by card and getting an instant yes',
    plain: 'Dependable programs that check every step, so thousands of people can use them at once.',
    scene: 'payment',
    tools: [
      { name: 'Java', icon: 'java' },
      { name: 'Spring', icon: 'spring' },
      { name: 'Hibernate', icon: 'hibernate' },
    ],
  },
  {
    field: 'Data Analysis',
    example: 'A shop knowing what will sell this festival',
    plain: 'Turning long lists of numbers into simple pictures that help people decide.',
    scene: 'chart',
    tools: [
      { name: 'Jupyter', icon: 'jupyter' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'NumPy', icon: 'numpy' },
    ],
  },
  {
    field: 'Data Engineering',
    example: 'Like a town’s water supply, but for information',
    plain: 'Collecting it from many places, cleaning it, and delivering it where it is needed.',
    scene: 'pipeline',
    tools: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Spark', icon: 'apachespark' },
      { name: 'Airflow', icon: 'apacheairflow' },
    ],
  },
  {
    field: 'Websites & Apps',
    example: 'Ordering food from your phone',
    plain: 'The screens you tap, and the hidden part that carries your order to the right place.',
    scene: 'delivery',
    tools: [
      { name: 'React', icon: 'react' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'TypeScript', icon: 'typescript' },
    ],
  },
  {
    field: 'Cloud',
    example: 'Photos that stay safe even if you lose your phone',
    plain: 'Your files and apps live on secure computers elsewhere, ready from any device.',
    scene: 'cloud',
    tools: [
      { name: 'Docker', icon: 'docker' },
      { name: 'AWS', icon: 'amazonwebservices' },
      { name: 'Azure', icon: 'azure' },
    ],
  },
];

const iconSrc = (icon: string) => `./tech-icons/${icon}.svg`;

const LogoRow: React.FC<{ items: Tech[]; reverse?: boolean }> = ({ items, reverse = false }) => (
  <div className="tech-marquee">
    <div className={`tech-marquee-track ${reverse ? 'tech-marquee-reverse' : ''}`}>
      {/* The second copy makes the loop seamless; assistive tech reads only the first */}
      {[false, true].map((isCopy) => (
        <ul
          key={String(isCopy)}
          aria-hidden={isCopy || undefined}
          className={`tech-marquee-list ${isCopy ? 'tech-marquee-copy' : ''}`}
        >
          {items.map((t) => (
            <li
              key={t.icon}
              className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-[#E6DFD1] bg-white px-4 py-2.5 shadow-2xs"
            >
              <img src={iconSrc(t.icon)} alt="" width={28} height={28} decoding="async" className="h-7 w-7 object-contain" />
              <span className="whitespace-nowrap text-sm font-semibold text-[#182458]">{t.name}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

const StoryCard: React.FC<{ story: Story; index: number }> = ({ story, index }) => {
  const reduce = useReducedMotion();
  const sceneRef = useRef<HTMLDivElement | null>(null);
  // Scenes loop only while on screen, to spare phone batteries
  const inView = useInView(sceneRef, { amount: 0.2 });

  return (
    <TiltCard
      as="article"
      max={5}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col overflow-hidden rounded-2xl border border-[#E6DFD1] bg-white shadow-2xs transition-colors hover:border-[#C8962E]/70"
    >
      <div ref={sceneRef} className="bg-[#182458] px-4 py-3">
        <TechScene name={story.scene} play={inView && !reduce} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-[#8A6418]">{story.field}</p>
        <h3 className="mt-1 font-display text-base font-bold leading-snug text-[#182458]">{story.example}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4A556E]">{story.plain}</p>
        <ul
          aria-label={`Tools used in ${story.field}`}
          className="mt-auto flex flex-wrap gap-x-3.5 gap-y-1.5 pt-4"
        >
          {story.tools.map((t) => (
            <li key={t.icon} className="inline-flex items-center gap-1.5 text-xs font-medium text-[#556078]">
              <img src={iconSrc(t.icon)} alt="" width={16} height={16} className="h-4 w-4 object-contain" />
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </TiltCard>
  );
};

export const TechShowcase: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <section id="technology" className="overflow-x-clip border-t border-[#E6DFD1] bg-white py-14 sm:py-18">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-4 text-center sm:px-6"
      >
        <ClipReveal className="font-display text-2xl font-bold text-[#182458] sm:text-3xl">
          Technology You Already Use
        </ClipReveal>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4A556E] sm:text-base">
          These are the tools engineers work with. You may not know their names, but you meet what
          they make possible every day.
        </p>
      </motion.div>

      <div className="mx-auto mt-8 max-w-6xl space-y-3">
        <LogoRow items={ROW_ONE} />
        <LogoRow items={ROW_TWO} reverse />
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {STORIES.map((story, i) => (
          <StoryCard key={story.field} story={story} index={i} />
        ))}
      </div>
    </section>
  );
};
