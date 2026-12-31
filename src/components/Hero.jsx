import styles from "../style";
import LetsConnect from "./LetsConnect";
import Lottie from "react-lottie-player";
import animationData from "../lotties/person-coding.json";
import { aboutMe, leetcodeStats, githubStats } from "../constants";
import { SiLeetcode } from "react-icons/si";
import { AiFillGithub } from "react-icons/ai";
import { BsArrowUpRight } from "react-icons/bs";


// lottie config
const defaultOptions = {
  loop: true,
  play: true,
  animationData: animationData,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
};

const Hero = () => {
  return (
    <section
      id="home"
      className={`flex md:flex-row flex-col ${styles.paddingY}`}
    >
      <div
        className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}
      >
        {/* Hero text */}
        <div className="flex flex-row justify-between items-center w-full text-white">
          <h1 className="flex-1 font-ubuntu font-bold tracking-tight ss:text-[70px] text-[50px] text-white ss:leading-[78px] leading-[58px]">
            Hi there!
            <br className="sm:block hidden" /> I am
          </h1>

          <div className="ss:flex hidden md:mr-4 mr-0">
            <LetsConnect />
          </div>
        </div>

        <h1 className="mt-1 font-ubuntu font-bold tracking-tight ss:text-[66px] text-[48px] text-white ss:leading-[76px] leading-[56px] w-full">
          <span className="text-gradient">{aboutMe.name}</span>
        </h1>
        <p className="font-inter font-normal text-slate-300 text-[18px] leading-[30px] tracking-wide max-w-[470px] mt-4">
          {aboutMe.intro}
        </p>

        {/* LeetCode & GitHub stats summary */}
        <div className="mt-7 grid w-full max-w-[600px] grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href={leetcodeStats.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 transition-all duration-300 hover:border-teal-200/40 hover:bg-white/[0.06]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SiLeetcode className="text-[18px] text-amber-400" />
                <span className="font-ubuntu text-[14.5px] font-bold tracking-tight text-white">
                  LeetCode
                </span>
                <span className="rounded-full bg-teal-200/15 px-2 py-0.5 font-mono text-[10px] font-medium text-teal-200">
                  {leetcodeStats.badge}
                </span>
              </div>
              <BsArrowUpRight className="text-[14px] text-dimWhite transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-200" />
            </div>
            <div className="mt-3 flex items-start justify-between gap-2 border-t border-white/10 pt-3">
              <div>
                <p className="font-mono text-[16px] font-semibold tabular-nums text-white">
                  {leetcodeStats.rating}
                </p>
                <p className="whitespace-nowrap font-inter text-[10.5px] text-slate-400">
                  Top {leetcodeStats.topPercentage}
                </p>
              </div>
              <div>
                <p className="font-mono text-[16px] font-semibold tabular-nums text-white">
                  {leetcodeStats.solved}
                </p>
                <p className="font-inter text-[10.5px] text-slate-400">Solved</p>
              </div>
              <div>
                <p className="whitespace-nowrap font-mono text-[12.5px] font-semibold tabular-nums leading-[24px]">
                  <span className="text-emerald-400">{leetcodeStats.easy}</span>
                  <span className="text-slate-500">/</span>
                  <span className="text-amber-400">{leetcodeStats.medium}</span>
                  <span className="text-slate-500">/</span>
                  <span className="text-rose-400">{leetcodeStats.hard}</span>
                </p>
                <p className="whitespace-nowrap font-inter text-[10.5px] text-slate-400">
                  E / M / H
                </p>
              </div>
            </div>
          </a>

          <a
            href={githubStats.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 transition-all duration-300 hover:border-teal-200/40 hover:bg-white/[0.06]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AiFillGithub className="text-[19px] text-white" />
                <span className="font-ubuntu text-[14.5px] font-bold tracking-tight text-white">
                  GitHub
                </span>
                <span className="rounded-full bg-teal-200/15 px-2 py-0.5 font-mono text-[10px] font-medium text-teal-200">
                  @{githubStats.username}
                </span>
              </div>
              <BsArrowUpRight className="text-[14px] text-dimWhite transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-200" />
            </div>
            <div className="mt-3 flex items-start justify-between gap-2 border-t border-white/10 pt-3">
              <div>
                <p className="font-mono text-[16px] font-semibold tabular-nums text-white">
                  {githubStats.repos}
                </p>
                <p className="font-inter text-[10.5px] text-slate-400">Repos</p>
              </div>
              <div>
                <p className="font-mono text-[16px] font-semibold tabular-nums text-white">
                  {githubStats.contributions}
                </p>
                <p className="whitespace-nowrap font-inter text-[10.5px] text-slate-400">
                  Contribs (1y)
                </p>
              </div>
              <div>
                <p className="whitespace-nowrap font-mono text-[12.5px] font-semibold leading-[24px] text-teal-200">
                  {githubStats.topStack}
                </p>
                <p className="whitespace-nowrap font-inter text-[10.5px] text-slate-400">
                  Top Stack
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>

      <div
        className={`flex-1 flex ${styles.flexCenter} md:my-0 my-10 relative`}
      >
        <div className="relative z-index-[5] h-[90%] w-[85%]">
          <Lottie {...defaultOptions} />
        </div>
        <div className="absolute z-[1] w-[50%] h-[50%] rounded-full bottom-40 white__gradient"></div>
      </div>

      <div className={`ss:hidden ${styles.flexCenter}`}>
        <LetsConnect />
      </div>
    </section>
  );
};

export default Hero;
