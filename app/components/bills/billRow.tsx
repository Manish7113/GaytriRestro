import Select from "@/app/components/ui/select";
import Checkbox from "@/app/components/ui/checkbox";
import IconButton from "@/app/components/ui/iconButton";

const quantities = [
  "Half",
  "Full",
  ...Array.from({ length: 98 }, (_, i) => i + 2),
];

export default function BillRow({
  row,
  index,
  updateRow,
  deleteRow,
  items,
  Categories,
}: any) {
  console.log(row);

  const myList = items.filter((i: any) => i.categoryId == row.category);
  console.log(myList, "my list");
  return (
    <div
      className="
        grid grid-cols-5 gap-4 items-end
        p-4 rounded-2xl 
        backdrop-blur-xl bg-white/20 
        border border-white/40
        shadow-[0_6px_18px_rgba(0,0,0,0.07),0_0_20px_rgba(255,255,255,0.45)]
        transition-all
      "
    >
      {/* Item Select */}
      <Select
        label="Category"
        value={row.Category}
        placeHolder="Select Item"
        onChange={(e) => updateRow(index, "category", e.target.value)}
        options={Categories.map((i: any) => ({
          label: `${i.name}`,
          value: i.id,
        }))}
        className="rounded-xl"
      />
      <Select
        label="Item"
        value={row.item}
        placeHolder="Select Item"
        onChange={(e) => updateRow(index, "item", e.target.value)}
        options={items
          .filter((i: any) => i.categoryId == row.category)
          .map((i: any) => ({
            label: `${i.name} — ₹${i.price}`,
            value: i.name,
          }))}
        className="rounded-xl"
      />

      {/* Quantity */}
      <Select
        label="Qty"
        disabled={row.item === ""}
        value={row.quantity}
        placeHolder="Select Qunatity"
        onChange={(e) => updateRow(index, "quantity", e.target.value)}
        options={quantities.map((q) => ({ label: q.toString(), value: q }))}
        className="rounded-xl"
      />

      {/* Parcel Checkbox */}
      {/* <Checkbox
        label="Parcel"
        disabled={row.item === ""}
        checked={row.parcel}
        onChange={(e) => updateRow(index, "parcel", e.target.checked)}
        className="pt-2 mb-2"
      /> */}

      {/* Amount Field — glassy */}
      <div
        className="
          flex flex-col gap-1
          rounded-xl
          backdrop-blur-lg bg-white/40 
          border border-white/50
          shadow-[0_4px_12px_rgba(0,0,0,0.06)]
          px-3 py-2
        "
      >
        <label className="text-sm font-medium text-gray-800">Amount</label>
        <input
          disabled
          value={row.amount}
          className="
            bg-transparent outline-none text-gray-900
            font-semibold
          "
        />
      </div>

      {/* Delete Row Button */}
      <IconButton
        disabled={index === 0}
        onClick={() => deleteRow(index)}
        className="
          rounded-xl
          backdrop-blur-lg bg-white/40 
          border border-white/50
          shadow-[0_4px_12px_rgba(0,0,0,0.08)]
          hover:bg-white/60
          transition
        "
      >
        ❌
      </IconButton>
    </div>
  );
}
