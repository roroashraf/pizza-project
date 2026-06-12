"use client";

import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

type Pizza = {
  id: number;
  name: string;
  price: number;
  image: string;
  ingredients: string[];
};

export default function PizzaCard({ pizza }: any) {
  const { addToCart } = useCart();

  return (
     <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="card p-4 group cursor-pointer"
    >
      {/* Image */}
      <div className="overflow-hidden rounded-xl">
        <motion.img
          src={pizza.image}
          className="w-full h-40 object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <h2 className="text-xl font-bold mt-3">{pizza.name}</h2>

      <p className="text-sm text-gray-500">
        {pizza.ingredients.join(", ")}
      </p>

      <div className="flex justify-between items-center mt-4">
        <span className="font-semibold">{pizza.price} EGP</span>

        {/* Animated Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => addToCart(pizza)}
          className="btn btn-primary"
        >
          Add 
        </motion.button>
      </div>
    </motion.div>
  );
}