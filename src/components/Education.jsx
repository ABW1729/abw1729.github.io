import styles, { layout } from "../style";
import { educationList } from "../constants";
import Lottie from "react-lottie-player";
import animationData from "../lotties/quiz-mode-teal-dark.json";
import { motion } from "framer-motion";

// lottie config
const defaultOptions = {
  loop: true,
  play: true,
  animationData: animationData,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
};

const FeatureCard = ({
  icon,
  title,
  degree,
  duration,
  content1,
  content2,
  index,
}) => (
  <div
    className={`flex flex-row rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-teal-200/30 hover:bg-white/[0.04]
	${index === educationList.length - 1 ? "mb-0" : "mb-6"}`}
  >
    <div
      className={`h-[64px] w-[64px] flex-shrink-0 rounded-full ${styles.flexCenter} bg-white/95 p-1.5 ring-2 ring-white/20`}
    >
      <img src={icon} alt={title} className="h-full w-full object-contain" />
    </div>
    <div className="ml-5 flex flex-1 flex-col">
      <h4 className="mb-1 font-ubuntu text-[21px] font-bold tracking-tight leading-[28px] text-gradient">
        {title}
      </h4>
      <p className="mb-1.5 font-inter text-[15.5px] font-medium text-white">
        {degree}
      </p>
      <time className="mb-3 inline-block w-fit rounded-md bg-teal-200/10 px-2.5 py-0.5 font-mono text-[12px] font-medium text-teal-200/90">
        {duration}
      </time>
      <p className="mb-1.5 font-inter text-[14.5px] leading-[1.65] text-slate-300">
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-teal-300/70 align-middle"></span>
        {content1}
      </p>
      {content2 && (
        <p className="mb-1 font-inter text-[14.5px] leading-[1.65] text-slate-300">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-teal-300/70 align-middle"></span>
          {content2}
        </p>
      )}
    </div>
  </div>
);

const Education = () => {
  return (
    <section id="education">
      <h1 className="flex-1 font-ubuntu text-[42px] font-bold tracking-tight text-white ss:text-[54px] ss:leading-[72px] leading-[56px]">
        Education
      </h1>
      <motion.div
        className={layout.sectionReverse}
        whileInView={{ x: [-60, 0], opacity: [0, 1] }}
        transition={{ duration: 1 }}
      >
        <div className={layout.sectionImgReverse}>
          <div className="w-[80%] h-[80%] relative z-[5]">
            <Lottie {...defaultOptions} />
          </div>

          {/* gradient start */}
          <div className="absolute z-[3] -left-1/2 top-0 w-[50%] h-[50%] rounded-full white__gradient" />
          <div className="absolute z-[0] w-[50%] h-[50%] -left-1/2 bottom-0 rounded-full pink__gradient" />
          {/* gradient end */}
        </div>

        <div className={`${layout.sectionInfo} flex-col`}>
          {educationList.map((feature, index) => (
            <FeatureCard key={feature.id} index={index} {...feature} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
