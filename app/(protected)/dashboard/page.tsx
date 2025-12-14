"use client";
import { useState } from "react";
import Button from "@/app/components/ui/button";
import Input from "@/app/components/ui/input";
import RadioGroup from "@/app/components/ui/radioGroup";
import Modal from "@/app/components/ui/modal";
import StatsCard from "../../components/ui/statasCard";
import { BarChart3, CheckCircle, Download, PieChart } from "lucide-react";
import { useBillStore } from "@/app/lib/billStore";

export default function DashboardPage() {
  const [open, setOpen] = useState(false);
  const [gender, setGender] = useState("male");
  const { bills } = useBillStore();

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
        <StatsCard
          value={`₹${bills.reduce((sum, bill) => sum + bill.total, 0)}`}
          label="All Earnings"
          sublabel={new Date()
            .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
            .toLowerCase()}
          gradient="bg-gradient-to-r from-orange-400 to-pink-400"
          icon={<BarChart3 />}
        />

        <StatsCard
          value="290+"
          label="Page Views"
          sublabel={new Date()
            .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
            .toLowerCase()}
          gradient="bg-gradient-to-r from-orange-600 to-pink-500"
          icon={<PieChart />}
        />

        <StatsCard
          value={bills?.length}
          label="Task Completed"
          sublabel={new Date()
            .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
            .toLowerCase()}
          gradient="bg-gradient-to-r from-rose-400 to-pink-500"
          icon={<CheckCircle />}
        />

        <StatsCard
          value="500"
          label="Downloads"
          sublabel={new Date()
            .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
            .toLowerCase()}
          gradient="bg-gradient-to-r from-orange-300 to-rose-400"
          icon={<Download />}
        />
      </div>

      <Button onClick={() => setOpen(true)}>Open Modal</Button>

      <Modal open={open} onClose={() => setOpen(false)} title="User Details">
        <div className="space-y-4">
          <Input label="Name" placeholder="Enter full name" />
          <Input label="Email" placeholder="Enter email" type="email" />

          <RadioGroup
            label="Gender"
            options={[
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
            ]}
            value={gender}
            onChange={setGender}
          />

          <Button className="w-full" variant="primary">
            Save
          </Button>
        </div>
      </Modal>
    </>
  );
}
