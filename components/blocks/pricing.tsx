"use client";

import * as React from "react";
import { CheckIcon } from "@orbital-lab/icons";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Card,
  ToggleGroup,
  ToggleGroupItem,
} from "@orbital-lab/react";

export type BillingPeriod = "monthly" | "yearly";

export interface PricingBlockProps {
  /** Called with the plan name when a visitor picks one. */
  onSelectPlan?: (plan: string, period: BillingPeriod) => void;
}

const plans = [
  {
    name: "Starter",
    summary: "For a first store.",
    monthly: 19,
    yearly: 15,
    action: "Choose Starter",
    features: ["1 location", "2 staff accounts", "500 products", "Email support"],
  },
  {
    name: "Growth",
    summary: "For a team that ships daily.",
    monthly: 59,
    yearly: 47,
    action: "Choose Growth",
    recommended: true,
    features: ["5 locations", "15 staff accounts", "Unlimited products", "Shipping rules", "Chat support"],
  },
  {
    name: "Scale",
    summary: "For several brands at once.",
    monthly: 189,
    yearly: 151,
    action: "Choose Scale",
    features: ["Unlimited locations", "Unlimited staff accounts", "Custom checkout", "Audit log", "Phone support"],
  },
];

const questions = [
  ["Can I change plans later?", "Yes. An upgrade starts right away and you pay the difference. A downgrade starts with the next bill."],
  ["What happens after the trial?", "Your store pauses until you pick a plan. Nothing is deleted for 90 days."],
  ["Do you charge per sale?", "No. You pay your card processor's fee and the price of your plan."],
] as const;

export function PricingBlock({ onSelectPlan }: PricingBlockProps) {
  const [period, setPeriod] = React.useState<BillingPeriod>("yearly");
  return (
    <main className="orbital-block-page orbital-block-pricing">
      <header className="orbital-block-lead">
        <h1>Pay for the size you are</h1>
        <p>Every plan includes the full store, free updates, and a 14-day trial.</p>
        <ToggleGroup aria-label="Billing period" value={period} onValueChange={(next) => next && setPeriod(next as BillingPeriod)}>
          <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
          <ToggleGroupItem value="yearly">Yearly, save 20%</ToggleGroupItem>
        </ToggleGroup>
      </header>

      <div className="orbital-block-plans">
        {plans.map((plan) => (
          <Card key={plan.name} className="orbital-block-plan" data-recommended={plan.recommended ? "" : undefined}>
            <div className="orbital-block-card-header">
              <h2>{plan.name}</h2>
              {plan.recommended ? <Badge>Recommended</Badge> : null}
            </div>
            <p>{plan.summary}</p>
            <p className="orbital-block-price">
              <strong key={period}>${plan[period]}</strong>
              <span>per month{period === "yearly" ? ", billed yearly" : ""}</span>
            </p>
            <Button fullWidth variant={plan.recommended ? "primary" : "outline"} onClick={() => onSelectPlan?.(plan.name, period)}>
              {plan.action}
            </Button>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <CheckIcon size={16} />
                  {feature}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <section className="orbital-block-faq" aria-labelledby="pricing-questions">
        <h2 id="pricing-questions">Questions about billing</h2>
        <Accordion type="single" collapsible defaultValue="0">
          {questions.map(([question, answer], index) => (
            <AccordionItem key={question} value={String(index)}>
              <AccordionHeader>
                <AccordionTrigger>{question}</AccordionTrigger>
              </AccordionHeader>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </main>
  );
}
