import { AllocationRow } from "./Widgets";
import { allocations } from "@/lib/constants";

export default function AllocationOverlay() {
  return (
    <div className="bg-white rounded-card shadow-elevated p-5 border border-brand-rule" style={{ width: 220 }}>
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[28px] font-bold text-brand-dark">$125</span>
          <span className="text-[13px] text-brand-brown-light">/month</span>
        </div>
        <div className="flex gap-1 pt-1.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="w-[7px] h-[7px] rounded-full"
              style={{
                background: i <= 3 ? "#5A7247" : "transparent",
                border: `1.5px solid ${i <= 3 ? "#5A7247" : "#D4CFC9"}`,
              }}
            />
          ))}
        </div>
      </div>
      <div className="text-[11px] font-semibold text-brand-brown-light my-2">
        Customized Monthly
      </div>
      {allocations.map((a) => (
        <AllocationRow key={a.label} {...a} />
      ))}
      <button className="w-full bg-brand-green text-white border-none rounded-lg py-2.5 text-[12px] font-semibold mt-2 cursor-pointer hover:bg-brand-green-dark transition-colors">
        Manage
      </button>
    </div>
  );
}
