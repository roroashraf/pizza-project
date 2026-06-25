import { NextResponse } from "next/server";

import Order from "@/models/Order";

import { connectDB } from "@/lib/mongodb";

export async function GET() {
  await connectDB();

  const orders =
    await Order.find()
      .sort({
        createdAt: -1,
      });

  return NextResponse.json(
    orders
  );
}

export async function POST(
  req: Request
) {
  try {
    await connectDB();

    const data =
      await req.json();

    const orderNumber =
      "PZ-" +
      Math.floor(
        10000 +
          Math.random() * 90000
      );

    const order =
      await Order.create({
        ...data,
        orderNumber,
      });

    return NextResponse.json(
      order
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Failed to create order",
      },
      {
        status: 500,
      }
    );
  }
}