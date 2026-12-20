import React from "react";
import "./ScrollReaveal.css";
import { motion } from "framer-motion";

function ScrollReaveal({ children }) {
  return (
    <motion.div
      className="scroll-reveal"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReaveal;
