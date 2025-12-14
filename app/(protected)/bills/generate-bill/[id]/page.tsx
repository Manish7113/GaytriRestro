"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useBillStore } from "@/app/lib/billStore";
import Input from "@/app/components/ui/input";
import Button from "@/app/components/ui/button";
import BillRow from "@/app/components/bills/billRow";
import { FOOD_CATEGORIES, FOOD_ITEMS } from "@/app/lib/foodItems";

export default function GenerateBill() {
  const addBill = useBillStore((s) => s.addBill);
  const { bills } = useBillStore();
  const router = useRouter();

  const params = useParams();

  const id = params.id;

  const [to, setTo] = useState("");
  const [parsalCharges, setParsalCharges] = useState(0);
  const [mobileNumber, setMobileNumber] = useState("");
  const [rows, setRows] = useState([
    {
      category: "",
      item: "",
      price: 0,
      quantity: "Full",
      amount: 0,
    },
  ]);

  const updateRow = (index: number, key: string, value: any) => {
    const existingObj: any = rows[index];

    existingObj[key] = value;

    if (key === "category") {
      existingObj.item = "";
      existingObj.price = 0;
      existingObj.quantity = "Full";

      existingObj.amount = 0;
    }
    if (key === "item") {
      const food = FOOD_ITEMS.find((f) => f.name === existingObj.item);
      const price = food ? food.price : 0;
      existingObj.price = price;
      if (existingObj.quantity === "Full") {
        existingObj.amount = existingObj.price;
      } else if (existingObj.quantity === "Half") {
        existingObj.amount = existingObj.price / 2 + 10;
      } else {
        existingObj.amount = existingObj.price * +existingObj.quantity;
      }

      existingObj.amount = existingObj.amount;

      setRows((prev) =>
        prev.map((row, i) => (i === index ? { ...existingObj } : row))
      );
    } else {
      existingObj[key] = value;

      if (existingObj.quantity === "Full") {
        existingObj.amount = existingObj.price;
      } else if (existingObj.quantity === "Half") {
        existingObj.amount = existingObj.price / 2 + 10;
      } else {
        existingObj.amount = existingObj.price * +existingObj.quantity;
      }

      existingObj.amount = existingObj.amount;

      setRows((prev) =>
        prev.map((row, i) => (i === index ? { ...existingObj } : row))
      );
    }
  };

  const addRow = () => {
    setRows([
      ...rows,
      {
        category: "",
        item: "",
        price: 0,
        quantity: "Full",
        amount: 0,
      },
    ]);
  };
  const deleteRow = (index: number) =>
    rows.length > 1 && setRows(rows.filter((_, idx) => idx !== index));

  const onSubmit = () => {
    let total = rows.reduce((sum, r) => sum + r.amount, 0);
    console.log(rows, "rows");
    total += parsalCharges;
    const newBill = {
      id: Date.now().toString(),
      to,

      mobileNumber,
      time: new Date().toLocaleString(),
      items: rows,
      parsalCharges,
      total,
    };

    addBill(newBill);
    const previousBill = JSON.parse(localStorage.getItem("bills") || "[]");
    if (previousBill === null) {
      localStorage.setItem("bills", JSON.stringify([newBill]));
    } else {
      localStorage.setItem("bills", JSON.stringify([...previousBill, newBill]));
    }

    router.push("/bills");
  };

  useEffect(() => {
    if (id !== "new") {
      const data = bills.find((b) => b.id === id);
      if (data) {
        setTo(data.to);
        setMobileNumber(data.mobileNumber);
        setRows(data.items as any);
      }
    }
  }, [id]);

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-800 drop-shadow-sm">
          Generate Bill
        </h1>

        <h6>{new Date().toLocaleString()}</h6>
      </div>

      {/* First row: To + Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          placeholder="Customer name"
        />

        <Input
          label="Mobile"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          placeholder="Customer Mobile No."
        />
      </div>

      {/* Glassy rows container */}
      <div
        className="
          space-y-4 
          p-5 
          rounded-2xl 
          backdrop-blur-xl 
          bg-white/30 
          shadow-[0_6px_20px_rgba(0,0,0,0.06),0_0_20px_rgba(255,255,255,0.4)]
          border border-white/50
        "
      >
        {rows.map((row, index) => (
          <BillRow
            key={index}
            row={row}
            index={index}
            updateRow={updateRow}
            deleteRow={deleteRow}
            items={FOOD_ITEMS}
            Categories={FOOD_CATEGORIES}
          />
        ))}

        <Button
          variant="secondary"
          onClick={addRow}
          className="
            mt-3 
            rounded-xl 
            backdrop-blur-lg 
            bg-white/40 
            border border-white/50 
            shadow-[0_4px_12px_rgba(0,0,0,0.08)]
            hover:bg-white/60
          "
        >
          ➕ Add Row
        </Button>
      </div>
      <Input
        label="Parsal Charges"
        value={parsalCharges}
        type="number"
        onChange={(e) => setParsalCharges(Number(e.target.value))}
        placeholder="Parsal Charges"
      />

      <Button
        className="
          mt-4 
          rounded-xl 
          py-3
          shadow-[0_4px_15px_rgba(0,0,0,0.12)] 
        "
        onClick={onSubmit}
      >
        Submit
      </Button>
    </div>
  );
}
