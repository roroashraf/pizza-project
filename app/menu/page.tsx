"use client";

import { pizzas } from "../data/pizzas";
import PizzaCard from "../components/PizzaCard";
import { motion } from "framer-motion";

export default function MenuPage() {
  return (
     <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Menu</h1>

       <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
        className="grid sm:grid-cols-2 md:grid-cols-3 gap-6"
      >
        {pizzas.map((pizza) => (
          <motion.div
            key={pizza.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <PizzaCard pizza={pizza} />
          </motion.div>
        ))}
      </motion.div>
    </div>
    
  );
}