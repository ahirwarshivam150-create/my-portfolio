import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { contactInfo } from "../constants";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID || "service_default",
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID || "template_default",
        {
          from_name: form.name,
          to_name: contactInfo.name,
          from_email: form.email,
          to_email: contactInfo.email,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY || "public_key_default"
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);

          alert("Ahh, something went wrong. Please try again or reach out directly via email/phone.");
        }
      );
  };

  return (
    <div className='flex flex-col gap-10'>
      {/* Direct Contact Options Cards */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <a
          href={`mailto:${contactInfo.email}`}
          className='bg-tertiary p-6 rounded-2xl border border-white/5 hover:border-[#915EFF] transition duration-300 flex items-center gap-4 group'
        >
          <div className='w-12 h-12 rounded-full bg-[#915EFF]/10 flex items-center justify-center text-[#915EFF] text-xl group-hover:bg-[#915EFF] group-hover:text-white transition duration-300'>
            ✉️
          </div>
          <div>
            <p className='text-secondary text-[13px] font-medium'>Email</p>
            <p className='text-white text-[15px] font-bold break-all'>{contactInfo.email}</p>
          </div>
        </a>

        <a
          href={`tel:${contactInfo.phone}`}
          className='bg-tertiary p-6 rounded-2xl border border-white/5 hover:border-[#915EFF] transition duration-300 flex items-center gap-4 group'
        >
          <div className='w-12 h-12 rounded-full bg-[#915EFF]/10 flex items-center justify-center text-[#915EFF] text-xl group-hover:bg-[#915EFF] group-hover:text-white transition duration-300'>
            📞
          </div>
          <div>
            <p className='text-secondary text-[13px] font-medium'>Phone</p>
            <p className='text-white text-[15px] font-bold'>{contactInfo.phone}</p>
          </div>
        </a>

        <a
          href={contactInfo.linkedinUrl}
          target='_blank'
          rel='noopener noreferrer'
          className='bg-tertiary p-6 rounded-2xl border border-white/5 hover:border-[#915EFF] transition duration-300 flex items-center gap-4 group'
        >
          <div className='w-12 h-12 rounded-full bg-[#915EFF]/10 flex items-center justify-center text-[#915EFF] text-xl group-hover:bg-[#915EFF] group-hover:text-white transition duration-300'>
            🔗
          </div>
          <div>
            <p className='text-secondary text-[13px] font-medium'>LinkedIn</p>
            <p className='text-white text-[15px] font-bold'>{contactInfo.linkedin}</p>
          </div>
        </a>
      </div>

      {/* Form and 3D Earth Model */}
      <div className={`xl:mt-4 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}>
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
        >
          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact.</h3>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className='mt-8 flex flex-col gap-6'
          >
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-3'>Your Name</span>
              <input
                type='text'
                name='name'
                value={form.name}
                onChange={handleChange}
                placeholder="What's your name?"
                required
                className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
              />
            </label>
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-3'>Your Email</span>
              <input
                type='email'
                name='email'
                value={form.email}
                onChange={handleChange}
                placeholder="What's your email address?"
                required
                className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
              />
            </label>
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-3'>Your Message</span>
              <textarea
                rows={5}
                name='message'
                value={form.message}
                onChange={handleChange}
                placeholder='What would you like to say?'
                required
                className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
              />
            </label>

            <button
              type='submit'
              className='bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary border border-white/10 hover:border-[#915EFF] transition duration-300'
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </motion.div>

        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
        >
          <EarthCanvas />
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
