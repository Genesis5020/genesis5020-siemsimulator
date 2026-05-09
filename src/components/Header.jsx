import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-6"
    >
      <pre className="text-green-400 text-xs md:text-sm leading-tight font-mono
        drop-shadow-[0_0_6px_#22c55e]">
{`▄▀█ █▀▄ █▀█ █░█ █▀▄▀█   █▀▀ ▀█▀ █▀▄▀█   █▀ █ █▀▄▀█
█▀█ █▄▀ █▄█ ▀▄▀ █░▀░█   █▄▄ ░█░ █░▀░█   ▄█ █ █░▀░█`}
      </pre>

      <p className="text-green-500 text-xs mt-2 tracking-widest
        drop-shadow-[0_0_6px_#22c55e]">
        developed by xen0byt3
      </p>
    </motion.div>
  );
}