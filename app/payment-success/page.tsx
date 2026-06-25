"use client";

import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function PaymentSuccessContent() {
  // PASTE ALL YOUR CURRENT CODE HERE

  const [orderDetails, setOrderDetails] =
  useState<any>(null);

  const searchParams = useSearchParams();

const cashOrderNumber =
  searchParams.get("orderNumber");

  const isCashOrder = !!cashOrderNumber;

  const [orderNumber, setOrderNumber] =
    useState("");

    const { clearCart } = useCart();

  useEffect(() => {
    console.log("Payment success page loaded");

    const pendingOrder =
      localStorage.getItem("pendingOrder");

    const savedOrder =
      localStorage.getItem("lastOrder");

    // For cash orders
  if (savedOrder) {
    setOrderDetails(
      JSON.parse(savedOrder)
    );
  }
  
 // For Stripe orders
  if (pendingOrder) {
    setOrderDetails(
      JSON.parse(pendingOrder)
    );
  }

      console.log(
  "Pending order:",
  pendingOrder
);


    if (!pendingOrder) return;

     // Stripe save-to-MongoDB logic continues here...
const alreadySaved =
  sessionStorage.getItem("orderSaved");

if (alreadySaved === pendingOrder) {
  return;
}

sessionStorage.setItem(
  "orderSaved",
  pendingOrder
);

  console.log(
  "Sending order to MongoDB..."
);
    fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: pendingOrder,
    })
      .then((res) => res.json())
      .then((order) => {
        setOrderNumber(
          order.orderNumber
        );

         clearCart();

        localStorage.removeItem(
          "pendingOrder"
        );
        localStorage.removeItem("lastOrder");
        
        localStorage.removeItem("cart");

      })
      .catch(console.error);
  }, [clearCart]);

  return (
    <div className="max-w-3xl mx-auto p-6">

  <div className="bg-white rounded-3xl shadow-lg p-8">

    <div className="text-center mb-8">
      <div className="text-6xl mb-4">
        ✅
      </div>

      <h1 className="text-4xl font-bold mb-4">
          {isCashOrder
              ? "🍕 Order Placed Successfully"
              : "🎉 Payment Successful"}
      </h1>

      <p className="text-gray-600 mb-6">
          {isCashOrder
              ? "Your order has been received and is being prepared."
              : "Your payment was successful and your order is being prepared."}
              Thank you for ordering with PizzaStore.
      </p>
         </div>

 {/* Order Number */}

    <div className="bg-green-50 border rounded-2xl p-4 mb-6">
      <p className="text-gray-500">
        Order Number
      </p>

      <p className="font-bold text-xl">
        {orderNumber ||
          cashOrderNumber}
      </p>
    </div>

    {/* Customer Info */}

    {orderDetails && (
      <>
        <div className="mb-8">
          <h2 className="font-semibold text-xl mb-4">
            Customer Information
          </h2>

          <div className="space-y-2 text-gray-700">
            <p>
              <strong>Name:</strong>{" "}
              {
                orderDetails.customerName
              }
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {orderDetails.phone}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {
                orderDetails.address
              }
            </p>
          </div>
        </div>

        {/* Order Items */}

        <div className="mb-8">
          <h2 className="font-semibold text-xl mb-4">
            Order Items
          </h2>

          <div className="space-y-4">
            {orderDetails.items?.map(
              (item: any) => (
                <div
                  key={item.id}
                  className="flex justify-between border-b pb-3"
                >
                  <div>
                    <p className="font-medium">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Qty:{" "}
                      {
                        item.quantity
                      }
                    </p>
                  </div>

                  <p className="font-semibold">
                    {item.price *
                      item.quantity}{" "}
                    EGP
                  </p>
                </div>
              )
            )}
          </div>
        </div>

        {/* Payment */}

        <div className="mb-8">
          <h2 className="font-semibold text-xl mb-4">
            Payment
          </h2>

          <p>
            {orderDetails.paymentMethod ===
            "card"
              ? "💳 Paid Online"
              : "💵 Cash On Delivery"}
          </p>
        </div>

        {/* Totals */}

        <div className="border-t pt-6">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>

            <span>
              {orderDetails.total}
              {" "}EGP
            </span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Delivery</span>

            <span>30 EGP</span>
          </div>

          <div className="flex justify-between text-2xl font-bold mt-4">
            <span>Total</span>

            <span>
              {orderDetails.total +
                30}
              {" "}EGP
            </span>
          </div>
        </div>
      </>
    )}

  </div>

</div>
  );
}

export default function PaymentSuccessPage() {
   return (
    <Suspense fallback={<div>Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}