import React from "react";
import { contactInfo } from "../constants";

const Footer = () => {
  return (
    <footer className='w-full bg-black-100 py-8 border-t border-white/10 text-white-100'>
      <div className='max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4'>
        <div className='text-center sm:text-left'>
          <p className='text-white font-bold text-[18px]'>Shivam Ahirwar</p>
          <p className='text-secondary text-[14px] mt-1'>
            Computer Science Engineering Student
          </p>
        </div>

        <div className='flex items-center gap-6 text-[14px]'>
          <a
            href={contactInfo.linkedinUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-[#915EFF] transition duration-300'
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className='hover:text-[#915EFF] transition duration-300'
          >
            Email
          </a>
          <a
            href={`tel:${contactInfo.phone}`}
            className='hover:text-[#915EFF] transition duration-300'
          >
            Phone
          </a>
        </div>

        <p className='text-secondary text-[13px] text-center sm:text-right'>
          © {new Date().getFullYear()} Shivam Ahirwar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
