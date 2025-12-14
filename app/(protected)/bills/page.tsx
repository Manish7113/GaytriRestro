"use client";
import Link from "next/link";
import Button from "@/app/components/ui/button";
import DataTable from "@/app/components/ui/dataTable";
import { Bill, useBillStore } from "@/app/lib/billStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import DeleteConfirmModal from "../../components/ui/confirmationModel";
// import { useBillStore } from "@/lib/billStore";

export default function BillsPage() {
  const { bills, addMultipleBills } = useBillStore();
  const router = useRouter();
  const [myBills, setMyBills] = useState<Bill[]>(bills);
  const [selectedRow, setSelectedRow] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [key, setKey] = useState(Math.random());

  useEffect(() => {
    const previousBill = JSON.parse(localStorage.getItem("bills") || "[]");

    if (previousBill) {
      const mergedBills = [...previousBill, ...bills];

      const uniqueBills = Object.values(
        mergedBills.reduce((acc, bill) => {
          acc[bill.id] = bill; // if same id appears again, last one overwrites
          return acc;
        }, {})
      );

      setMyBills(uniqueBills as Bill[]);
      addMultipleBills(uniqueBills as Bill[]);
    } else {
      setMyBills(bills);
    }
  }, []);

  const handleDelete = (billId: string) => {
    const updatedBills = myBills.filter((b) => b.id !== billId);
    localStorage.setItem("bills", JSON.stringify(updatedBills));
    setMyBills(updatedBills);

    setOpenModal(false);
    setSelectedRow(null);
    setKey(Math.random());
  };

  const columns = [
    { field: "id", headerName: "Id" },
    { field: "to", headerName: "Customer" },
    { field: "mobileNumber", headerName: "Mobile" },
    { field: "time", headerName: "Date & Time" },
    {
      field: "total",
      headerName: "Total",
      renderCell: ({ row }: any) => (
        <span className="font-semibold text-green-600">₹{row.total}</span>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: ({ row }: any) => (
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/bills/${row.id}`);
            }}
            className="text-orange-300 text-md cursor-pointer"
          >
            <Pencil />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpenModal(true);
              setSelectedRow(row?.id);
            }}
            className="text-red-600 cursor-pointer"
          >
            <Trash2 />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Bills</h1>

        <Link href="/bills/generate-bill/new">
          <Button>Add</Button>
        </Link>
      </div>
      <DataTable
        key={key}
        rows={myBills}
        columns={columns}
        onRowClick={(row: any) => router.push(`/bills/${row.id}`)}
      />

      <DeleteConfirmModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setSelectedRow(null);
        }}
        onConfirm={() => {
          handleDelete(selectedRow ? selectedRow : "");
        }}
      />
    </div>
  );
}
