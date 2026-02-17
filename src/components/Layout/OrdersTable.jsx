import { memo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

  const orders = [
    {
      id: "INV001",
      customer: "Alex Johnson",
      product: "Delta Mouse",
      amount: 1269.34,
      status: "Completed",
      date: "16-02-2026",
    },
    {
      id: "INV002",
      customer: "Sarah Smith",
      product: "Mechanical Keyboard",
      amount: 899.99,
      status: "Processing",
      date: "15-02-2026",
    },
    {
      id: "INV003",
      customer: "Michael Brown",
      product: "Gaming Monitor",
      amount: 2299.5,
      status: "Pending",
      date: "14-02-2026",
    },
    {
      id: "INV004",
      customer: "Emily Davis",
      product: "USB-C Hub",
      amount: 199.99,
      status: "Cancelled",
      date: "13-02-2026",
    },
    {
      id: "INV005",
      customer: "Daniel Wilson",
      product: "Wireless Headphones",
      amount: 499.0,
      status: "Processing",
      date: "12-02-2026",
    },
    {
      id: "INV006",
      customer: "Olivia Martinez",
      product: "Webcam 4K",
      amount: 349.99,
      status: "Completed",
      date: "11-02-2026",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      case "Processing":
        return "bg-blue-100 text-blue-700";
      default:
        return "";
    }
  };

const OrdersTable = () => {

  return (
    <div className="w-full overflow-x-auto bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead>Order ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Amount ($)</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {orders.map((order) => (
            <TableRow
              key={order.id}
              className="hover:bg-black/10 transition"
            >
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>{order.product}</TableCell>
              <TableCell className="font-semibold">
                ${order.amount.toLocaleString()}
              </TableCell>
              <TableCell>
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusStyle(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>
              </TableCell>
              <TableCell>{order.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default memo(OrdersTable);
