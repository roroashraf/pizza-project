"use client";
import { useCart } from "../context/CartContext";
import StripeProvider from "../components/StripeProvider";
import StripePaymentForm from "../components/StripePaymentForm";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();

  const { cart, total, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] =
    useState("cash");

  const [clientSecret, setClientSecret] =
  useState("");  

  const [form, setForm] = useState({
  name: "",
  phone: "",
  address: "",
});

const [errors, setErrors] = useState({
  name: "",
  phone: "",
  address: "",
});

  useEffect(() => {
  if (
    paymentMethod === "card" &&
    total > 0
  ) {
    fetch("/api/create-payment-intent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: total * 100,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      })
      .catch(console.error);
  }
}, [paymentMethod, total]);

  const validateForm = () => {
  const newErrors = {
    name: "",
    phone: "",
    address: "",
  };

  let isValid = true;

  if (!form.name.trim()) {
    newErrors.name = "Name is required";
    isValid = false;
  }

  if (!form.phone.trim()) {
    newErrors.phone = "Phone number is required";
    isValid = false;
  }

  if (!form.address.trim()) {
    newErrors.address = "Address is required";
    isValid = false;
  }
console.log(form);
  setErrors(newErrors);

  return isValid;
};

  const handleSubmit = async () => {
     if (!validateForm()) return;

  try {
    const res = await fetch(
      "/api/orders",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          customerName:
            form.name,

          phone:
            form.phone,

          address:
            form.address,

          paymentMethod:
            paymentMethod,

          items: cart,

          total,
        }),
      }
    );

    const order =
      await res.json();

     clearCart();

     localStorage.setItem(
  "lastOrder",
  JSON.stringify({
    customerName: form.name,
    phone: form.phone,
    address: form.address,
    paymentMethod: "cash",
    items: cart,
    total,
    orderNumber:
      order.orderNumber,
  })
);

  router.push(
  `/payment-success?orderNumber=${order.orderNumber}`
);

    console.log(order);

  } catch (err) {
    console.error(err);
  }
};

const savePendingOrder = () => {
   if (!validateForm()) {
    return false;
  }
  localStorage.setItem(
    "pendingOrder",
    JSON.stringify({
      customerName: form.name,
      phone: form.phone,
      address: form.address,
      paymentMethod: "card",
      items: cart,
      total,
    })
  );
  return true;
};

  return (
  <div className="max-w-7xl mx-auto px-4 py-8">
  <h1 className="text-4xl font-bold mb-8">
    Checkout
  </h1>

  <div className="grid lg:grid-cols-3 gap-8">

     <div className="lg:col-span-2 bg-white rounded-3xl shadow p-6">
  <h2 className="text-2xl font-semibold mb-6">
    Delivery Information
  </h2>

  <div className="space-y-4">

    <div>
      <input
        value={form.name}
        placeholder="Full Name"
        className="w-full border rounded-xl p-4"
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      {errors.name && (
        <p className="text-red-500 text-sm mt-1">
          {errors.name}
        </p>
      )}
    </div>

    <div>
      <input
        value={form.phone}
        placeholder="Phone Number"
        className="w-full border rounded-xl p-4"
        onChange={(e) =>
          setForm({
            ...form,
            phone: e.target.value,
          })
        }
      />

      {errors.phone && (
        <p className="text-red-500 text-sm mt-1">
          {errors.phone}
        </p>
      )}
    </div>

    <div>
      <textarea
        value={form.address}
        placeholder="Delivery Address"
        rows={2}
        className="w-full border rounded-xl p-4"
        onChange={(e) =>
          setForm({
            ...form,
            address: e.target.value,
          })
        }
      />

      {errors.address && (
        <p className="text-red-500 text-sm mt-1">
          {errors.address}
        </p>
      )}
    </div>
  </div>

  <h2 className="text-xl font-semibold mt-8 mb-4">
    Payment Method
  </h2>

  <div className="space-y-3">
    <label className="flex items-center gap-3 border p-4 rounded-xl cursor-pointer hover:bg-gray-50">
      <input
        type="radio"
        checked={paymentMethod === "cash"}
        onChange={() =>
          setPaymentMethod("cash")
        }
      />
      💵 Cash On Delivery
    </label>

    <label className="flex items-center gap-3 border p-4 rounded-xl cursor-pointer hover:bg-gray-50">
      <input
        type="radio"
        checked={paymentMethod === "card"}
        onChange={() =>
          setPaymentMethod("card")
        }
      />
      💳 Pay Online
    </label>
  </div>

  {paymentMethod === "card" &&
    clientSecret && (
      <div className="mt-6">
        <StripeProvider
          clientSecret={clientSecret}
        >
          <StripePaymentForm
            savePendingOrder={
              savePendingOrder
            }
          />
        </StripeProvider>
      </div>
    )}

  {paymentMethod === "cash" && (
    <button
      onClick={handleSubmit}
      className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-semibold"
    >
      Place Order
    </button>
  )}
</div>

<div className="bg-white rounded-3xl shadow p-6 h-fit sticky top-24">
  <h2 className="text-2xl font-semibold mb-6">
    Order Summary
  </h2>

  <div className="space-y-4">
    {cart.map((item) => (
      <div
        key={item.id}
        className="flex justify-between"
      >
        <div>
          <p className="font-medium">
            {item.name}
          </p>

          <p className="text-sm text-gray-500">
            Qty: {item.quantity}
          </p>
        </div>

        <p>
          {item.price *
            item.quantity}{" "}
          EGP
        </p>
      </div>
    ))}
  </div>

  <hr className="my-6" />

  <div className="flex justify-between mb-2">
    <span>Subtotal</span>
    <span>{total} EGP</span>
  </div>

  <div className="flex justify-between mb-2">
    <span>Delivery</span>
    <span>30 EGP</span>
  </div>

  <div className="flex justify-between text-xl font-bold mt-4">
    <span>Total</span>
    <span>{total + 30} EGP</span>
  </div>
</div>
  </div>
</div>
  );
}
