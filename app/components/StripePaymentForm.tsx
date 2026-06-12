"use client";

import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

import { useState } from "react";

export default function StripePaymentForm({
  savePendingOrder,
}: {
  savePendingOrder: () => boolean;
}) {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setLoading(true);
    setMessage("");


    console.log("Saving pending order...");
    // Save order details before redirecting
   const saved = savePendingOrder();

if (!saved) {
  setLoading(false);
  return;
}

   console.log(
  localStorage.getItem("pendingOrder")
);

    const { error } =
      await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url:
            "http://localhost:3000/payment-success",
        },
      });

    if (error) {
      setMessage(
        error.message || "Payment failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="border rounded-2xl p-6 bg-gray-50 mt-4">
      <h3 className="font-semibold mb-4">
        Secure Card Payment
      </h3>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <PaymentElement />

        {message && (
          <div className="text-red-500">
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={!stripe || loading}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl"
        >
          {loading
            ? "Processing..."
            : "Pay Securely"}
        </button>
      </form>
    </div>
  );
}