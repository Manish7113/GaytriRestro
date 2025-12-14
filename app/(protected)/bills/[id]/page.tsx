"use client";

import { type Bill, useBillStore } from "@/app/lib/billStore";
import { Phone, ArrowLeft, Printer } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import QRImage from "../../../../public/QRImage.svg";
import Image from "next/image";
import { FOOD_CATEGORIES } from "@/app/lib/foodItems";

export default function BillsPage() {
  const { bills } = useBillStore();
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [bill, setBill] = useState<Bill>();

  useEffect(() => {
    if (!id) return;
    const data = bills.find((b) => String(b.id) === String(id));
    setBill(data || bills[0]);
  }, [id, bills]);

  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (!printRef.current) return;

    const printContents = printRef.current.innerHTML;
    const win = window.open("", "", "width=300,height=600");

    win?.document.write(`
      <html>
        <head>
          <title>Bill Receipt</title>

          <style>
            body {
              font-family: monospace;
              width: 240px; /* Perfect for 58mm receipt printers */
              margin: 0 auto;
              padding: 10px;
              font-size: 13px;
            }

            .center { text-align: center; }
            .bold { font-weight: bold; }
            .line { border-top: 1px dashed #000; margin: 8px 0; }

            table {
              width: 100%;
              border-collapse: collapse;
            }

            td {
              padding: 4px 0;
            }
          </style>

        </head>
        <body>${printContents}</body>
      </html>
    `);

    win?.document.close();
    win?.print();
  };

  const findCategory = (category: string) => {
    const categoryData = FOOD_CATEGORIES.find((c) => c.id === category);

    return categoryData?.name;
  };

  if (!bill) return <div className="p-5">Loading...</div>;

  return (
    <div key={bill.id} className="p-5 space-y-5">
      {/* Buttons */}
      <div className="flex justify-between">
        <button
          onClick={() => router.push("/bills")}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600"
        >
          <Printer size={18} />
          Print
        </button>
      </div>

      {/* Main Bill Card */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">{bill.to}</h2>
            <p className="text-sm text-gray-600">{bill.time}</p>
          </div>

          <div className="flex items-center gap-2">
            <Phone className="w-[16px]" /> {bill.mobileNumber}
          </div>
        </div>

        {/* Items */}
        <div className="mt-4 bg-white/60 rounded-xl p-4 shadow-inner border border-white/40">
          <div className="grid grid-cols-5 text-sm font-semibold text-gray-700 mb-3">
            <span>Category</span>
            <span>Item</span>
            <span>Price</span>
            <span>Qty</span>
            <span>Amount</span>
          </div>

          <div className="space-y-2">
            {bill.items.map((it, idx) => (
              <div
                key={idx}
                className="grid grid-cols-5 text-sm text-gray-800 bg-white/40 p-2 rounded-lg"
              >
                <span>{findCategory(it.category)}</span>
                <span>{it.item}</span>
                <span>₹{it.price}</span>
                <span>{it.quantity}</span>

                <span>₹{it.amount}</span>
              </div>
            ))}
          </div>

          <div className="text-right mt-4 font-semibold text-sm text-black-400">
            Parsal Charges: ₹{bill.parsalCharges}
          </div>
          <div className="text-right mt-2 font-semibold text-lg text-green-600">
            Total: ₹{bill.total}
          </div>
        </div>
      </div>

      {/* PRINTABLE RECEIPT */}
      <div className="hidden" ref={printRef}>
        <div className="center bold text-[12px]">Shree Gayatri Restaurant</div>

        <div className="center text-[8px]">
          A 9/16, Mahakal Vanijiya Kendra Nanakheda Ujjain <br />
          {/* (A Unit Of MB Hotel & Resort Pvt. Ltd.) */}
        </div>

        <div className="center text-[8px]">8821894148,9669920542</div>
        <div className="center">0734-3553082</div>
        {/* <div className="center text-[8px]">
          The Principle Place of Business Address is : A 9/16, Mahakal Vanijiya
          Kendra Nanakheda Ujjain
        </div> */}

        <div className="center text-[8px]">
          GSTIN No : 23AACCG6881H2M <br />
          FSSAI : 11415730000388
        </div>

        <div className="line"></div>

        <div className="flex justify-between text-[10px]">
          <span>Date: {bill.time?.split(",")[0]}</span>
          <span>{bill.time?.split(",")[1]}</span>

          <br />
          <span>Bill No: {bill.id}</span>
        </div>

        <div className="text-[10px]">Cashier: biller</div>

        <div className="line"></div>

        <table className="w-full text-[10px]">
          <tbody>
            <tr style={{ borderBottom: "1px solid #000" }}>
              <td style={{ width: "60%" }}>Item</td>
              <td>Qty</td>
              <td style={{ textAlign: "right" }}>Amount</td>
            </tr>

            {bill.items.map((it, idx) => (
              <tr key={idx}>
                <td>{it.item}</td>
                <td>
                  {it.quantity === "Half"
                    ? "0.5"
                    : it.quantity === "Full"
                    ? "1"
                    : it.quantity}
                </td>
                <td style={{ textAlign: "right" }}>₹{it.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="line"></div>

        <div className="flex justify-between text-[10px]">
          <span>Total Qty:</span>
          <span>{bill.items.length}</span>
        </div>
        <div className="flex justify-between text-[10px]">
          <span>Parsal Charges:</span>
          <span>{bill.parsalCharges}</span>
        </div>

        <div className="flex justify-between text-[10px]">
          <span>Sub Total:</span>
          <span>₹{bill.total}</span>
        </div>

        {/* GST Section */}
        <div className="flex justify-between text-[10px]">
          <span>SGST @ 2.5%</span>
          <span>₹ {(bill.total * 0.025).toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-[10px]">
          <span>CGST @ 2.5%</span>
          <span>₹ {(bill.total * 0.025).toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-[10px]">
          <span>Round Off</span>
          <span>₹ 0.00</span>
        </div>

        <div className="line"></div>

        <div className="bold text-[12px]" style={{ textAlign: "right" }}>
          Grand Total: ₹ {bill.total}
        </div>

        <div className="line"></div>

        <div className="center text-[10px]">
          * Goods once sold will not be taken back <br />
          * Subject to Ujjain Jurisdiction <br />* Item rates are inclusive of
          taxes
        </div>

        <div className="center text-[12px] bold mt-2">
          Thanks and Visit Again.
        </div>
        <div className="center mt-2">
          <Image
            src={QRImage}
            alt="QR Code"
            style={{ width: "150px", height: "150px", margin: "10px" }}
          />
        </div>

        <div className="center text-[10px] mt-1">Share your feedback</div>
      </div>
    </div>
  );
}
