import React from "react";
import { experiences, skills } from "../constants";
import { layout } from "../style";
import { motion } from "framer-motion";
import { BsLink45Deg } from "react-icons/bs";

export const SkillIcon = ({ icon, name }) => {
  return (
    <div className="group flex flex-col items-start">
      <span className="text-[28px] text-white transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-teal-200">
        {React.createElement(icon)}
      </span>
      <p className="mt-2 font-inter text-[12px] font-medium tracking-wide text-slate-300/80 transition-colors duration-200 group-hover:text-white">
        {name}
      </p>
    </div>
  );
};

const SkillCard = (props) => {
  return (
    <motion.div
      whileInView={{ y: [-16, 0], opacity: [0, 1] }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mx-2 mb-10 w-full border-l border-white/15 pl-6"
    >
      <div className="relative -left-[30.5px] top-5 h-2.5 w-2.5 rounded-full bg-teal-300 ring-4 ring-primary"></div>
      <div className="mb-6 flex flex-row items-center">
        <h4 className="font-ubuntu text-[19px] font-bold tracking-tight text-gradient leading-[28px]">
          {props.title}
        </h4>
      </div>
      <div className="grid grid-cols-3 gap-x-6 gap-y-7">
        {props.items.map((item, index) => (
          <SkillIcon key={item.id} index={index} {...item} />
        ))}
      </div>
    </motion.div>
  );
};

const Content = ({ text, link }) => {
  return (
    <li className="relative pl-4 font-inter text-[14.5px] leading-[1.65] text-slate-300">
      <span className="absolute left-0 top-[10px] h-1.5 w-1.5 rounded-full bg-teal-300/70"></span>
      {text}{" "}
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer">
          <BsLink45Deg
            size="1rem"
            className="inline text-teal-200 hover:text-white"
          />
        </a>
      ) : null}
    </li>
  );
};

const ExperienceCard = (props) => {
  return (
    <motion.div
      whileInView={{ y: [20, 0], opacity: [0, 1] }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="w-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-teal-200/30 hover:bg-white/[0.04]"
    >
      <div className="mb-5 flex flex-row items-center gap-4">
        <div className="flex h-[54px] w-[54px] flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 ring-2 ring-white/20">
          <img
            src={props.logo}
            alt={props.organisation}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-col">
          {props.link ? (
            <a
              href={props.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-ubuntu text-[21px] font-bold tracking-tight text-gradient leading-[28px]"
            >
              {props.organisation}
              <BsLink45Deg className="text-[18px] text-dimWhite opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:text-teal-200" />
            </a>
          ) : (
            <h4 className="font-ubuntu text-[21px] font-bold tracking-tight text-gradient leading-[28px]">
              {props.organisation}
            </h4>
          )}
        </div>
      </div>
      <ol className="relative ml-2 border-l border-white/15 pl-6">
        {props.positions.map((position, index) => (
          <li
            key={index}
            className={`${
              index === props.positions.length - 1 ? "mb-0" : "mb-6"
            }`}
          >
            <div className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-teal-300 ring-4 ring-[#050a18]"></div>
            <h3 className="font-ubuntu text-[17.5px] font-medium tracking-tight text-white">
              {position.title}
            </h3>
            <time className="mt-1 inline-block rounded-md bg-teal-200/10 px-2.5 py-0.5 font-mono text-[12px] font-medium text-teal-200/90">
              {position.duration}
            </time>
            <ul className="mt-4 space-y-2.5">
              {position.content.map((info, idx) => (
                <Content key={idx} index={idx} {...info} />
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </motion.div>
  );
};

const SkillsAndExperience = () => {
  return (
    <section id="skills" className="mb-16">
      <h1 className="flex-1 font-ubuntu text-[42px] font-bold tracking-tight text-white ss:text-[54px] ss:leading-[72px] leading-[56px]">
        Skills & Experience
      </h1>
      <div className={`${layout.section} items-start gap-12 md:gap-14`}>
        {/* Skills */}
        <motion.div className="w-full md:w-[44%]">
          {skills.map((skill, index) => (
            <SkillCard key={index} index={index} {...skill} />
          ))}
        </motion.div>

        {/* Experience */}
        <motion.div className="flex w-full flex-1 flex-col space-y-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} index={index} {...exp} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsAndExperience;
