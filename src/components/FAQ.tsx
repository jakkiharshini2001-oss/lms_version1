import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { HelpCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const faqs = [
  {
    q: "How does LMS work for students?",
    a: "Browse our catalog, enroll in any course (free or paid), and start learning instantly. Track your progress, take quizzes, and earn a verified certificate when you complete a course — all from any device.",
  },
  {
    q: "Can I become an educator and sell my own courses?",
    a: "Yes. Sign up as an Educator to access the administrator dashboard. Upload videos, PDFs, and quizzes, organize lessons into modules, set your price, and we handle payments, hosting, and analytics for you.",
  },
  {
    q: "What payment methods are supported?",
    a: "We accept all major credit and debit cards, PayPal, Apple Pay, and Google Pay. Educators receive monthly payouts directly to their bank account or PayPal.",
  },
  {
    q: "Do I get a certificate after finishing a course?",
    a: "Absolutely. Every completed course awards a branded, verifiable certificate that you can share on LinkedIn, your résumé, or your personal portfolio.",
  },
  {
    q: "Can I watch courses offline?",
    a: "Yes. With our mobile apps you can download lessons for offline viewing — perfect for commutes, flights, or anywhere without an internet connection.",
  },
  {
    q: "Is there a refund policy?",
    a: "We offer a 30-day money-back guarantee on all paid courses. If you're not satisfied for any reason, contact support and we'll refund your purchase — no questions asked.",
  },
];

export const FAQ = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-secondary/40 py-20">
      <div className="container">
        <div className="mb-8 flex justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(-1)}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-md bg-primary-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
            <HelpCircle className="h-3.5 w-3.5" />
            FAQ
          </span>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-muted-foreground">
            Everything you need to know about LMS. Can't find the answer here? Reach out to our support team.
          </p>
        </Reveal>

        <Reveal className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-border bg-card p-2 shadow-card sm:p-4">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`item-${i}`}
                  className="border-b border-border last:border-b-0"
                >
                  <AccordionTrigger className="px-4 text-left font-display text-base font-semibold hover:no-underline sm:text-lg">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
