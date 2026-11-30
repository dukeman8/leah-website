import type { Metadata } from "next";
import Image from "next/image";
import ServiceLayout from "@/components/ServiceLayout";

const description =
  "Plan ahead to protect your wealth and pass more on to the people who matter. We provide tailored Inheritance Tax planning advice, including lifetime gifting, trusts, Family Investment Companies and available tax reliefs";

export const metadata: Metadata = {
  title: "Inheritance Tax Planning",
  description:
    "Tailored Inheritance Tax planning advice, including lifetime gifting, trusts, Family Investment Companies and available tax reliefs.",
};

export default function InheritanceTaxPlanningPage() {
  return (
    <ServiceLayout title="Inheritance Tax Planning" description={description}>
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#c8a96a]">
            Inheritance Tax Planning
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1f1f1f] leading-tight">
            Protect your wealth and plan for the next generation
          </h2>

          <p className="mt-6 leading-relaxed text-[#5f5a52]">{description}</p>
        </div>

        <div className="relative h-105 overflow-hidden rounded-xl">
          <Image
            src="/images/lasting-power-attorney.jpg"
            alt="Inheritance Tax planning advice"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </ServiceLayout>
  );
}
