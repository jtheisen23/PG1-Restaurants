import type { Metadata } from "next";
import { ApplicationForm } from "./application-form";
import { company } from "@/content/site";
import { Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply to join a PG1 Restaurants team — Jersey Mike's Subs, Dave's Hot Chicken or MÓGŪ Modern Chinese Kitchen.",
};

export default function ApplyPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Apply</Eyebrow>
          <h1 className="display text-[clamp(2rem,5vw,3.5rem)]">Join a winning team!</h1>
          <p className="mt-5 text-base leading-relaxed muted">
            Tell us a little about yourself and the hiring team will be in touch. If
            you have any additional questions, reach us at{" "}
            <a
              href={`tel:${company.phoneHref}`}
              className="font-semibold"
              style={{ color: "var(--accent)" }}
            >
              {company.phone}
            </a>
            .
          </p>
        </div>

        <div className="mt-12 max-w-2xl">
          <ApplicationForm />
        </div>
      </Container>
    </div>
  );
}
