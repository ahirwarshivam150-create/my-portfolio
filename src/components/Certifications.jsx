import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { certifications } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const CertificationCard = ({ index, title, organization, date, description }) => (
  <Tilt className='xs:w-[340px] w-full'>
    <motion.div
      variants={fadeIn("up", "spring", index * 0.3, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card h-full'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary rounded-[20px] p-6 min-h-[220px] flex flex-col justify-between h-full'
      >
        <div>
          <div className='flex justify-between items-start gap-2'>
            <span className='text-[12px] font-bold text-[#915EFF] uppercase bg-[#915EFF]/15 px-3 py-1 rounded-full'>
              {organization}
            </span>
            {date ? (
              <span className='text-[12px] text-secondary font-medium bg-black-200 px-2.5 py-1 rounded-full'>
                {date}
              </span>
            ) : null}
          </div>

          <h3 className='text-white text-[20px] font-bold mt-4 leading-snug'>
            {title}
          </h3>

          <p className='text-secondary text-[14px] mt-2 leading-[22px]'>
            {description}
          </p>
        </div>

        <div className='mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-white-100 text-[13px]'>
          <span className='text-emerald-400 font-bold'>✓ Verified Certification</span>
        </div>
      </div>
    </motion.div>
  </Tilt>
);

const Certifications = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Accomplishments & Courses</p>
        <h2 className={styles.sectionHeadText}>Certifications.</h2>
      </motion.div>

      <div className='mt-12 flex flex-wrap gap-7'>
        {certifications.map((cert, index) => (
          <CertificationCard key={`cert-${index}`} index={index} {...cert} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Certifications, "certifications");
