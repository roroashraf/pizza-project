"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] =
    useState([]);

  useEffect(() => {
    fetch("/api/orders")
      .then((res) =>
        res.json()
      )
      .then(setOrders);
  }, []);

  const updateStatus = async (
  id: string,
  status: string
) => {
  await fetch(
    `/api/orders/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        status,
      }),
    }
  );

  location.reload();
};

const deleteOrder = async (
  id: string
) => {
  await fetch(
    `/api/orders/${id}`,
    {
      method: "DELETE",
    }
  );

  location.reload();
};

const [search, setSearch] =
  useState("");

  orders.filter((o: any) =>
  o.customerName
    .toLowerCase()
    .includes(
      search.toLowerCase()
    )
)

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Orders
      </h1>
<div>
<input
  placeholder="Search..."
  value={search}
  onChange={(e) =>
    setSearch(
      e.target.value
    )
  }

/>
</div>


      <table className="w-full border">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map(
            (order: any) => (
              <tr
                key={order._id}
              >
                <td>
                  {
                    order.orderNumber
                  }
                </td>

                <td>
                  {
                    order.customerName
                  }
                </td>

                <td>
                  {order.total} EGP
                </td>

             <td>
                  <select
  value={order.status}
  onChange={(e) =>
    updateStatus(
      order._id,
      e.target.value
    )
  }
  className="border p-2 rounded"
>
  <option>Pending</option>
  <option>Preparing</option>
  <option>Baking</option>
  <option>Out for Delivery</option>
  <option>Delivered</option>
</select>
</td>   

                <td>
                  {
                    order.status
                  }
                </td>

                <td>
                    <button
  onClick={() =>
    deleteOrder(order._id)
  }
>
  Delete
</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}
