import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "../../components/layout";
import { GALLERY_ITEMS } from "../../lib/constants";

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <Layout>
      <motion.h1
        className="text-4xl font-bold tracking-tight sm:text-5xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        Gallery
      </motion.h1>
      <motion.p
        className="mt-4 text-lg text-text-secondary"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        A collection of photos and visual work.
      </motion.p>

      <motion.div
        className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {GALLERY_ITEMS.map((item, i) => (
          <motion.button
            key={item.id}
            className={`aspect-square rounded-lg bg-gradient-to-br ${item.gradient} flex cursor-pointer items-center justify-center`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.4 }}
            onClick={() => setSelected(item.id)}
          >
            <span className="text-sm font-medium text-white/80">
              {item.title}
            </span>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className={`aspect-square w-[80vmin] max-w-lg rounded-xl bg-gradient-to-br ${GALLERY_ITEMS.find((g) => g.id === selected)?.gradient} flex items-center justify-center`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-2xl font-semibold text-white/90">
                {GALLERY_ITEMS.find((g) => g.id === selected)?.title}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
