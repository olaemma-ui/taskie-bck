'use client';

import Link from "next/link";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

export default function Page() {
  return (
    <section className="bg-white h-screen p-4 flex items-center justify-center">
      <motion.div
        initial="hidden"
        animate="visible"
        className="verification max-w-[500px] rounded-[32px] bg-[#F5F7FA] mx-auto md:p-12 p-8 flex flex-col items-center justify-center gap-8"
      >
        {/* ✅ Success Icon */}
        <motion.div
          custom={0.1}
          variants={fadeInUp}
          className="rounded-full p-5 bg-[#009FD9]/12 h-[150px] w-[150px] flex items-center justify-center"
        >
          <svg
            width="54"
            height="31"
            viewBox="0 0 54 31"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.5625 18.5625L12.9375 27.9375M26.0625 12.9375L35.4375 3.5625M18.5625 18.5625L27.9375 27.9375L50.4375 3.5625"
              stroke="#009FD9"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* ✅ Heading + Description */}
        <motion.div
          custom={0.3}
          variants={fadeInUp}
          className="flex items-center justify-center flex-col"
        >
          <h1 className="text-black/90 font-semibold text-[24px] mb-2 text-center">
            Verification Successful
          </h1>
          <p className="text-[#808080] text-center">
            Welcome aboard! Let’s set up your profile so businesses can discover your expertise.
          </p>
        </motion.div>

        {/* ✅ Continue Button */}
        <motion.div custom={0.5} variants={fadeInUp} className="w-full">
          <Link
            href={"/"}
            className="min-w-full text-sm h-[45px] text-center flex items-center justify-center outline-none rounded-full! bg-[#009FD9] mt-5 text-white"
          >
            Continue to Login
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
