import { motion } from "framer-motion";
import { Layout } from "../../components/layout";
import { SITE } from "../../lib/constants";

export function Home() {
  return (
    <Layout>
      <div className="flex min-h-[60vh] flex-col justify-center">
        <motion.h1
          className="text-5xl font-bold tracking-tight sm:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          {SITE.name}
        </motion.h1>
        <motion.p
          className="mt-4 text-xl text-text-secondary sm:text-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {SITE.title}
        </motion.p>
        <motion.p
          className="mt-6 max-w-xl text-text-secondary"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {SITE.description}
        </motion.p>
      </div>
    </Layout>
  );
}
