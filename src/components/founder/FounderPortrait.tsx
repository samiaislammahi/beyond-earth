import Image from "next/image";
import { FOUNDER_CONTENT } from "@/data/founder";

export function FounderPortrait() {
  return (
    <div className="glass-card relative mx-auto max-w-[260px] overflow-hidden rounded-3xl p-2.5 sm:max-w-[320px] lg:max-w-none lg:p-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#22D3EE]/30 bg-[#050B18] lg:aspect-[4/5]">
        <Image
          src="/images/founder.jpg"
          alt={`${FOUNDER_CONTENT.name} — ${FOUNDER_CONTENT.roleTitle}`}
          fill
          priority
          sizes="(max-width: 1024px) 320px, 340px"
          className="object-cover object-[50%_58%] scale-[1.2] origin-[50%_62%] lg:scale-100 lg:origin-center lg:object-[50%_72%]"
        />
      </div>
    </div>
  );
}
