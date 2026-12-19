"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CustomizePanel } from "@/components/website/CustomizePanel";
import { SitePreview } from "@/components/website/SitePreview";
import { useStoredProfile } from "@/lib/profileStore";
import {
  SITE_COLORS,
  SITE_FONTS,
  type SiteColorId,
  type SiteFontId,
} from "@/lib/siteThemes";

export function WebsiteBuilder() {
  const router = useRouter();
  const profile = useStoredProfile();
  const [color, setColor] = useState<SiteColorId>("purple");
  const [font, setFont] = useState<SiteFontId>("geist");

  const accent = SITE_COLORS.find((c) => c.id === color)!.value;
  const fontFamily = SITE_FONTS.find((f) => f.id === font)!.family;

  return (
    <div className="min-h-screen bg-white pb-16 pt-10">
      <div className="mx-auto w-full max-w-[1330px] px-6">
        <h1 className="text-center text-[28px] font-bold leading-9 tracking-[-0.02em] text-[#2b2b33]">
          Here&apos;s your website
        </h1>
        <p className="mt-0.5 text-center text-[15px] leading-[22px] text-[#666]">
          Preview and customize the look — you can always change this later.
        </p>

        <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_510px]">
          <SitePreview
            username={profile?.username || "aanya"}
            avatar={profile?.avatar ?? null}
            accent={accent}
            fontFamily={fontFamily}
          />
          <CustomizePanel
            color={color}
            font={font}
            onColorChange={setColor}
            onFontChange={setFont}
          />
        </div>

        <div className="mt-[43px] flex flex-wrap gap-[18px]">
          <button
            type="button"
            className="h-16 cursor-pointer rounded-[8px] bg-brand px-[22px] text-[16px] font-medium text-white transition-colors hover:bg-brand-hover"
          >
            Complete Building the Website
          </button>
          <button
            type="button"
            onClick={() => router.push("/home")}
            className="h-16 w-[215px] cursor-pointer rounded-[8px] border border-[#e2e0dc] bg-[#f7f6f4] text-[16px] text-[#333] transition-colors hover:bg-[#efeeeb]"
          >
            Skip to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
