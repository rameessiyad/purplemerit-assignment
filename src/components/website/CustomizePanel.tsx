import { CreditCard, ImageIcon, Link as LinkIcon } from "lucide-react";
import {
  SITE_COLORS,
  SITE_FONTS,
  type SiteColorId,
  type SiteFontId,
} from "@/lib/siteThemes";

type CustomizePanelProps = {
  color: SiteColorId;
  font: SiteFontId;
  onColorChange: (id: SiteColorId) => void;
  onFontChange: (id: SiteFontId) => void;
};

const FEATURES = [
  { icon: ImageIcon, text: "Post exclusive content for your subscribers" },
  { icon: CreditCard, text: "Sell memberships & one-off unlocks" },
  { icon: LinkIcon, text: "Replace every other bio link with this one" },
];

const cardClass =
  "rounded-[20px] border border-[#e6e4e0] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.04)]";

export function CustomizePanel({ color, font, onColorChange, onFontChange }: CustomizePanelProps) {
  return (
    <div className="mt-[5px] flex flex-col gap-[14px]">
      <section className={`${cardClass} px-7 pb-7 pt-7 xl:h-[571px]`}>
        <h2 className="text-[18px] font-bold leading-7 tracking-[-0.02em] text-[#2b2b33]">
          Make it yours
        </h2>
        <p className="mt-[18px] text-[13px] leading-5 text-[#666]">
          Pick a look for your site. You can change this anytime.
        </p>

        <p className="mt-5 text-[14px] font-medium leading-5 text-[#333]">Color</p>
        <div role="radiogroup" aria-label="Color" className="mt-[22px] flex gap-4">
          {SITE_COLORS.map((c) => {
            const selected = c.id === color;
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onColorChange(c.id)}
                className="flex w-12 cursor-pointer flex-col items-center"
              >
                <span className="flex h-12 w-12 items-center justify-center">
                  <span
                    className={`h-9 w-9 rounded-full ${
                      selected ? "outline outline-2 outline-offset-4 outline-[#2b2b33]" : ""
                    }`}
                    style={{ backgroundColor: c.value }}
                  />
                </span>
                <span className="mt-[5px] whitespace-nowrap text-[12px] leading-4 text-[#666]">
                  {c.label}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-[14px] font-medium leading-5 text-[#333]">Font</p>
        <div role="radiogroup" aria-label="Font" className="mt-[22px] flex flex-col gap-2">
          {SITE_FONTS.map((f) => {
            const selected = f.id === font;
            return (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onFontChange(f.id)}
                className={`flex h-[46px] w-full cursor-pointer items-center gap-3 rounded-[10px] border-2 bg-[#f1efec] px-4 text-left text-[#2b2b33] ${
                  selected
                    ? "border-[#2b2b33]"
                    : "border-transparent shadow-[inset_0_0_0_1px_#e4e2de] hover:shadow-[inset_0_0_0_1px_#cfcdc8]"
                }`}
              >
                <span className="text-[18px] leading-none" style={{ fontFamily: f.family }}>
                  Aa
                </span>
                <span className="text-[14px]" style={{ fontFamily: f.family }}>
                  {f.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className={`${cardClass} px-7 pb-8 pt-6 xl:h-[170px]`}>
        <ul className="flex flex-col gap-[19px]">
          {FEATURES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-[14px] text-[15px] leading-6 text-[#444]">
              <Icon size={18} strokeWidth={1.5} className="shrink-0 text-[#333]" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
