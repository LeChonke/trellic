import Logo from "./Logo";
import { ChevronRight, PerksIcon, CheckIcon } from "./Icons";
import { NonprofitRow, MapArea, AllocationRow } from "./Widgets";
import { nonprofits, allocations } from "@/lib/constants";

const mapPins = [
  { x: "65%", y: "22%", label: "Jamaica Plain" },
  { x: "45%", y: "50%", label: "Youth Center" },
  { x: "72%", y: "70%", label: "Arts Network" },
];

function BrowserBar() {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-brand-rule bg-[#FDFCFA]">
      <Logo size="sm" />
      <div className="flex items-center gap-4 text-[12px] font-medium">
        <span className="font-semibold text-brand-dark">Dashboard</span>
        <span className="text-brand-brown-light">Discover</span>
        <span className="text-brand-brown-light">Cities</span>
      </div>
      <div className="flex items-center gap-2.5 text-[11px]">
        <span className="text-brand-brown-light">Sign in</span>
        <span className="bg-brand-dark text-white px-3 py-1 rounded-full font-semibold text-[10px]">
          Get started
        </span>
      </div>
    </div>
  );
}

interface DashboardMockupProps {
  variant?: "hero" | "steps";
}

export default function DashboardMockup({ variant = "hero" }: DashboardMockupProps) {
  const isHero = variant === "hero";

  return (
    <div className="bg-white rounded-card shadow-elevated overflow-hidden border border-brand-rule">
      <BrowserBar />
      <div className="flex" style={{ minHeight: isHero ? 280 : 240 }}>
        {/* Left panel */}
        <div className="flex-1 p-4 border-r border-brand-rule">
          {isHero ? (
            <>
              <div className="text-[28px] font-bold text-brand-dark">
                $1,200{" "}
                <span className="text-[12px] font-medium text-brand-brown-light">
                  Donated This Year
                </span>
              </div>
              <div className="text-[13px] font-medium text-brand-dark mt-1">
                8 <span className="text-brand-brown-light">Local Nonprofits</span>
              </div>
              <button className="w-full bg-brand-green text-white border-none rounded-lg py-2.5 text-[13px] font-semibold mt-3 cursor-pointer hover:bg-brand-green-dark transition-colors">
                Lock Donations
              </button>
              <div className="text-[13px] font-bold text-brand-dark mt-4 mb-2">
                Neighborhood Impact
              </div>
              {nonprofits.map((np) => (
                <NonprofitRow key={np.name} {...np} />
              ))}
            </>
          ) : (
            <>
              <div className="text-[26px] font-bold text-brand-dark">
                $125<span className="text-[13px] font-normal text-brand-brown-light">/month</span>
              </div>
              <div className="flex gap-1.5 my-2.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full"
                    style={{ background: i <= 3 ? "#5A7247" : "#D4CFC9" }}
                  />
                ))}
              </div>
              <div className="text-[12px] font-semibold text-brand-brown-light mb-2">
                Customized Monthly
              </div>
              {allocations.map((a) => (
                <AllocationRow key={a.label} {...a} />
              ))}
              <button className="w-full bg-brand-green text-white border-none rounded-lg py-2.5 text-[12px] font-semibold mt-2.5 cursor-pointer hover:bg-brand-green-dark transition-colors">
                Manage
              </button>
            </>
          )}
          {/* Member Perks */}
          <div className="flex items-center gap-2 pt-2.5 border-t border-brand-rule mt-2.5">
            <PerksIcon />
            <div className="flex-1">
              <div className="text-[12px] font-semibold text-brand-dark">Member Perks</div>
              <div className="text-[10px] text-brand-brown-light">
                Delayed donations by Together
              </div>
            </div>
            <ChevronRight size={14} />
          </div>
        </div>

        {/* Right: Map */}
        <div className="relative" style={{ width: isHero ? "42%" : "48%" }}>
          <MapArea pins={mapPins} className="w-full h-full" />
          {!isHero && (
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-brand-rule p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <CheckIcon />
                <span className="text-[12px] font-semibold text-brand-dark">Tax Summary</span>
                <span className="ml-auto">
                  <ChevronRight size={14} />
                </span>
              </div>
              {[
                { name: "Boston Symphony Tickets", amount: "$20" },
                { name: "Jamaica Plain Arts Center", amount: "$50" },
              ].map((t) => (
                <div
                  key={t.name}
                  className="flex items-center gap-1.5 text-[11px] text-brand-dark mb-1"
                >
                  <CheckIcon />
                  <span className="flex-1">{t.name}</span>
                  <span className="font-semibold">{t.amount}</span>
                </div>
              ))}
              <button className="bg-brand-green text-white border-none rounded-md px-3.5 py-1.5 text-[11px] font-semibold mt-1.5 cursor-pointer float-right hover:bg-brand-green-dark transition-colors">
                Email Report
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
