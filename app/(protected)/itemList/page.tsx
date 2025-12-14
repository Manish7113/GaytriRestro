"use client";
import Link from "next/link";
import Button from "@/app/components/ui/button";
import DataTable from "@/app/components/ui/dataTable";
import { useBillStore } from "@/app/lib/billStore";
import { FOOD_ITEMS } from "../../lib/foodItems";
// import { useBillStore } from "@/lib/billStore";

export default function BillsPage() {
  const { bills } = useBillStore();

  const columns = [
    { headerName: "ID", field: "id" },
    { headerName: "Name", field: "name" },
    { headerName: "Price", field: "price" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Items</h1>

        {/* <Link href="/bills/generate-bill">
          <Button>Add</Button>
        </Link> */}
      </div>

      <DataTable
        rows={FOOD_ITEMS}
        columns={columns}
        // onRowClick={(row: any) => router.push(`/bills/${row.id}`)}
      />
    </div>
  );
}
