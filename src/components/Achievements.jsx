import React, { useState, useEffect, useRef } from "react"; // Added useRef
import { BsLink45Deg } from "react-icons/bs";
import { achievements } from "../constants";
import { AiFillGithub } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa";
import { TiNews } from "react-icons/ti";
import styles from "../style";

const Achievements = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardTotalWidth, setCardTotalWidth] = useState(0); // Added state for card width
  const containerRef = useRef(null); // Added ref

  useEffect(() => {
    const updateCardWidth = () => {
      if (containerRef.current) {
        const card = containerRef.current.querySelector('.achievement-card');
        if (card) {
          const cardWidth = card.offsetWidth;
          const cardMargin = parseInt(window.getComputedStyle(card).marginRight, 10); 

          setCardTotalWidth(cardWidth + cardMargin); 
        }
      }
    };

    updateCardWidth(); 
    window.addEventListener("resize", updateCardWidth); 

    return () => {
      window.removeEventListener("resize", updateCardWidth); 
    };
  }, []);

  const handleNext = () => {
    if (currentIndex < achievements.length - 1) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };

  const isNextDisabled = currentIndex >= achievements.length - 1;
  const isPrevDisabled = currentIndex === 0;

  return (
    <section
      className="bg-primary overflow-hidden text-white mt-5 md:mt-10 relative"
      id="achievements"
    >
      <div className={`bg-primary ${styles.flexCenter} ${styles.paddingX}`}>
        <div className={`${styles.boxWidth}`}>
          <h1 className="flex-1 font-ubuntu text-[42px] font-bold tracking-tight text-white ss:text-[54px] ss:leading-[72px] leading-[56px]">
            Achievements
          </h1>
        </div>
      </div>
      <div className="absolute z-[0] w-[60%] h-[60%] -left-[50%] rounded-full blue__gradient bottom-40" />
      <div className={`bg-primary ${styles.flexCenter} ${styles.paddingX}`}>
        <div className={`${styles.boxWidth} overflow-hidden`}>
          <div className="my-20">
            <div
              ref={containerRef}
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * cardTotalWidth}px)`, // Updated to use card width
              }}
            >
              {achievements.map((achievement, index) => (
                <AchievementCard key={index} {...achievement} />
              ))}
            </div>
            <div className="flex justify-end mb-4">
              <button
                onClick={handlePrev}
                disabled={isPrevDisabled}
                className="p-2 bg-gray-700 rounded-full disabled:opacity-50 mx-2"
              >
                &lt;
              </button>
              <button
                onClick={handleNext}
                disabled={isNextDisabled}
                className="p-2 bg-gray-700 rounded-full disabled:opacity-50 mx-2"
              >
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AchievementCard = (props) => {
  return (
    <div className="achievement-card my-5 mr-6 flex w-[320px] flex-shrink-0 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-6 transition-colors duration-300 hover:border-teal-200/30 hover:bg-white/[0.04] md:mr-8 md:w-[400px]">
      <div className="mb-1 mt-1 flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-full bg-white p-1.5 ring-2 ring-white/20">
        <img
          src={props.icon}
          alt={props.event}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="mb-1 mt-4 flex flex-col justify-end">
        <p className="mb-2 font-ubuntu text-[19px] font-bold tracking-tight leading-[26px] text-white">
          {props.event}
        </p>
        {props.position && (
          <p className="mb-3 font-mono text-[13px] font-medium text-teal-200">
            {props.position}
          </p>
        )}
        {props.content1 && (
          <p className="mb-1.5 font-inter text-[14px] leading-[1.6] text-slate-300">
            🚀 {props.content1}
          </p>
        )}
        {props.content2 && (
          <p className="mb-1.5 font-inter text-[14px] leading-[1.6] text-slate-300">
            ⚡ {props.content2}
          </p>
        )}
        {props.content3 && (
          <p className="mb-3 font-inter text-[14px] leading-[1.6] text-slate-300">
            🔥 {props.content3}
          </p>
        )}
      </div>
      <div className="flex flex-row mb-2 font-poppins font-normal text-dimWhite">
        {props.article && (
          <a
            className="inline-flex items-center mr-2 hover:text-teal-200"
            href={props.article}
            target="_blank"
            rel="noopener noreferrer"
          >
            <TiNews size="1.5rem" className="inline" />
          </a>
        )}
        {props.youtube && (
          <a
            className="inline-flex items-center mr-2 hover:text-teal-200"
            href={props.youtube}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaYoutube size="1.5rem" className="inline" />
          </a>
        )}
        {props.github && (
          <a
            className="inline-flex items-center mr-2 hover:text-teal-200"
            href={props.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <AiFillGithub size="1.5rem" className="inline" />
          </a>
        )}
        {props.project && (
          <a
            className="inline-flex items-center hover:text-teal-200"
            href={props.project}
            target="_blank"
            rel="noopener noreferrer"
          >
            <BsLink45Deg size="1.5rem" className="inline" />
          </a>
        )}
      </div>
    </div>
  );
};

export default Achievements;
