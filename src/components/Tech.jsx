import React from "react";
import { motion } from "framer-motion";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies, skillsData } from "../constants";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import { skillIcons } from "../assets/skills/icons";

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Technical & Professional Abilities</p>
        <h2 className={styles.sectionHeadText}>Skills & Tools.</h2>
      </motion.div>

      {/* 3D Skill Canvas Balls */}
      <div className='flex flex-row flex-wrap justify-center gap-10 mt-10 mb-14'>
        {technologies.map((technology) => (
          <div className='w-28 h-28 flex flex-col items-center gap-2' key={technology.name}>
            <BallCanvas icon={technology.icon} />
            <span className='text-xs text-secondary font-medium'>{technology.name}</span>
          </div>
        ))}
      </div>

      {/* Categorized Skills Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8'>
        {skillsData.map((cat, catIndex) => (
          <motion.div
            key={cat.category}
            variants={fadeIn("up", "spring", catIndex * 0.15, 0.75)}
            className='bg-tertiary p-6 rounded-2xl border border-white/5 flex flex-col justify-between shadow-card hover:border-[#915EFF]/40 transition duration-300'
          >
            <div>
              <h3 className='text-white font-bold text-[18px] mb-4 border-b border-white/10 pb-2 text-[#915EFF] flex items-center justify-between'>
                <span>{cat.category}</span>
                <span className='text-xs text-secondary font-normal'>
                  ({cat.skills.length})
                </span>
              </h3>
              <div className='flex flex-wrap gap-2.5'>
                {cat.skills.map((skill) => (
                  <div
                    key={skill}
                    className='bg-black-200 py-2.5 px-4 rounded-xl border border-white/5 hover:border-[#915EFF]/60 transition duration-300 flex items-center gap-2.5 group'
                  >
                    <div className='flex items-center justify-center group-hover:scale-110 transition duration-300'>
                      {skillIcons[skill] || (
                        <span className='w-2 h-2 rounded-full bg-[#915EFF]' />
                      )}
                    </div>
                    <span className='text-white-100 text-[14px] font-medium'>
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "skills");
