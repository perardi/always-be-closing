import { motion } from "framer-motion";
import { Layout } from "../../components/layout";

export function Wolfram() {
  return (
    <Layout>
      <motion.h1
        className="text-4xl font-bold tracking-tight sm:text-5xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        Wolfram
      </motion.h1>
      <motion.p
        className="mt-4 text-lg text-text-secondary"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Work at Wolfram Research — building computational tools and interfaces
        for the world's largest collection of computable knowledge.
      </motion.p>
      <motion.div
        className="mt-12 space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <section>
          <h2 className="text-2xl font-semibold">Role</h2>
          <p className="mt-2 text-text-secondary">
            Placeholder description of role and responsibilities at Wolfram.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Projects</h2>
          <p className="mt-2 text-text-secondary">
            Placeholder description of key projects and contributions.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Impact</h2>
          <p className="mt-2 text-text-secondary">
            Placeholder description of outcomes and impact.
          </p>
        </section>
      </motion.div>
    </Layout>
  );
}
