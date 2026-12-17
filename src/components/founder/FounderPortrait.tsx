import Image from "next/image";
import { FOUNDER_CONTENT } from "@/data/founder";

export function FounderPortrait() {
  return (
    <div className="glass-card relative overflow-hidden rounded-3xl p-3">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#22D3EE]/30 bg-[#050B18]">
        <Image
          src="/images/founder.jpg"
          alt={`${FOUNDER_CONTENT.name} — ${FOUNDER_CONTENT.roleTitle}`}
          fill
          priority
          sizes="(max-width: 1024px) 384px, 340px"
          className="object-cover object-[50%_72%]"
        />
      </div>
    </div>
  );
}
