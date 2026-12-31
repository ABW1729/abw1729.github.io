import React from "react";
import { projects } from "../constants";
import { AiFillGithub } from "react-icons/ai";
import { BsLink45Deg } from "react-icons/bs";
import { motion } from "framer-motion";

const Project = (props) => {
  const contentPoints = props.content
    ? props.content.split(".").filter((p) => p.trim())
    : [];
  return (
    <motion.div
      className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-8 py-7 transition-all duration-300 hover:border-teal-200/30 hover:bg-white/[0.04]"
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <div>
        <div className="flex flex-col sm:-mx-3 sm:flex-row sm:items-center">
          <img
            className="h-20 w-20 flex-shrink-0 rounded-full object-cover ring-2 ring-white/20 sm:mx-3"
            src={props.image}
            alt={props.title}
          />

          <div className="mt-4 sm:mx-3 sm:mt-0">
            <h1 className="font-ubuntu text-[21px] font-bold tracking-tight leading-[28px] text-gradient">
              {props.title}
            </h1>
            <p className="mt-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Tech Stack
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-slate-200">
              {props.stack.map((tech, index) => (
                <div
                  key={tech.id}
                  index={index}
                  className="tooltip text-[20px] text-dimWhite transition-colors duration-200 hover:text-teal-200"
                >
                  {React.createElement(tech.icon)}
                  <span className="tooltiptext font-inter">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {contentPoints.length > 0 && (
          <ul className="mt-6 space-y-2 font-inter text-[14.5px] leading-[1.65] text-slate-300">
            {contentPoints.map((point, index) => (
              <li key={index} className="relative pl-4">
                <span className="absolute left-0 top-[10px] h-1.5 w-1.5 rounded-full bg-teal-300/70"></span>
                {point.trim()}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3">
        {props.github ? (
          <a
            href={props.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${props.title} GitHub repository`}
          >
            <AiFillGithub
              size="1.75rem"
              className="text-slate-300 transition-colors duration-200 hover:text-teal-200"
            />
          </a>
        ) : null}
        {props.link ? (
          <a
            href={props.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${props.title} live link`}
          >
            <BsLink45Deg
              size="1.85rem"
              className="text-slate-300 transition-colors duration-200 hover:text-teal-200"
            />
          </a>
        ) : null}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="mt-6">
      <h1 className="flex-1 font-ubuntu text-[42px] font-bold tracking-tight text-white ss:text-[54px] ss:leading-[72px] leading-[56px]">
        Projects
      </h1>

      <div className="container mx-auto mb-8 px-1 py-8">
        <div className="mt-4 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Project key={project.id} index={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
