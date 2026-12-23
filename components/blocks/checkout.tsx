"use client";

import * as React from "react";
import { MinusIcon, PlusIcon } from "@orbital-lab/icons";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Form,
  FormField,
  FormMessage,
  FormSubmit,
  Input,
  RadioGroup,
  RadioGroupItem,
} from "@orbital-lab/react";

export interface CheckoutLine {
  id: string;
  name: string;
  detail: string;
  /** Price of one item, in cents. */
  price: number;
  quantity: number;
}

export interface CheckoutValues {
  email: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  card: string;
  expiry: string;
  cvc: string;
}

export interface CheckoutBlockProps {
  lines?: CheckoutLine[];
  /** Discount codes and the share they take off, such as `{ WELCOME10: 0.1 }`. Check codes on your server as well. */
  promoCodes?: Record<string, number>;
  /** Take the payment. Return an error message, or nothing on success. Use your payment provider's fields for real cards. */
  onPay?: (values: CheckoutValues, order: { lines: CheckoutLine[]; delivery: string; total: number }) => Promise<string | void> | string | void;
}

const sampleLines: CheckoutLine[] = [
  { id: "lamp", name: "Desk lamp", detail: "Brass", price: 8900, quantity: 1 },
  { id: "throw", name: "Wool throw", detail: "Oat, 130 × 180 cm", price: 6400, quantity: 2 },
];

const deliveries = [
  { value: "standard", label: "Standard, free", description: "Arrives in 3 to 5 days", price: 0 },
  { value: "express", label: "Express, $12.00", description: "Arrives tomorrow", price: 1200 },
];

const money = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

export function CheckoutBlock({ lines: initialLines = sampleLines, promoCodes = { WELCOME10: 0.1 }, onPay }: CheckoutBlockProps) {
  const [lines, setLines] = React.useState(initialLines);
  const [delivery, setDelivery] = React.useState("standard");
  const [code, setCode] = React.useState("");
  const [promo, setPromo] = React.useState<string | null>(null);
  const [promoError, setPromoError] = React.useState("");

  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const discount = promo ? Math.round(subtotal * (promoCodes[promo] ?? 0)) : 0;
  const shipping = deliveries.find((option) => option.value === delivery)?.price ?? 0;
  const total = subtotal - discount + shipping;

  const changeQuantity = (id: string, change: number) =>
    setLines((current) => current.map((line) => (line.id === id ? { ...line, quantity: Math.max(1, line.quantity + change) } : line)));

  return (
    <main className="orbital-block-page orbital-block-checkout">
      <header className="orbital-block-heading">
        <div>
          <h1>Checkout</h1>
          <p>Northwind Home</p>
        </div>
      </header>

      <Form
        className="orbital-block-stack"
        defaultValues={{ email: "", name: "", address: "", city: "", postcode: "", card: "", expiry: "", cvc: "" }}
        validate={(values) => ({
          email: /^\S+@\S+\.\S+$/.test(values.email) ? undefined : "Enter an email for the receipt.",
          name: values.name.trim() ? undefined : "Enter the recipient's name.",
          address: values.address.trim() ? undefined : "Enter a street address.",
          city: values.city.trim() ? undefined : "Enter a city.",
          postcode: values.postcode.trim() ? undefined : "Enter a postcode.",
          card: values.card.replace(/\s/g, "").length >= 12 ? undefined : "Enter the full card number.",
          expiry: /^\d{2}\s?\/\s?\d{2}$/.test(values.expiry) ? undefined : "Use MM/YY.",
          cvc: /^\d{3,4}$/.test(values.cvc) ? undefined : "Enter 3 or 4 digits.",
        })}
        onSubmit={async (values, { setErrors }) => {
          const message = await onPay?.(values, { lines, delivery, total });
          if (message) setErrors({ form: message });
        }}
      >
        <Card>
          <CardHeader>
            <CardTitle as="h2">Deliver to</CardTitle>
          </CardHeader>
          <CardContent className="orbital-block-stack">
            <FormField name="email" label="Email">
              <Input type="email" autoComplete="email" />
            </FormField>
            <FormField name="name" label="Full name">
              <Input autoComplete="name" />
            </FormField>
            <FormField name="address" label="Street address">
              <Input autoComplete="street-address" />
            </FormField>
            <div className="orbital-block-form-row">
              <FormField name="city" label="City">
                <Input autoComplete="address-level2" />
              </FormField>
              <FormField name="postcode" label="Postcode">
                <Input autoComplete="postal-code" />
              </FormField>
            </div>
            <RadioGroup label="Delivery" variant="card" value={delivery} onValueChange={setDelivery}>
              {deliveries.map((option) => (
                <RadioGroupItem key={option.value} value={option.value} label={option.label} description={option.description} />
              ))}
            </RadioGroup>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle as="h2">Pay by card</CardTitle>
          </CardHeader>
          <CardContent className="orbital-block-stack">
            <FormField name="card" label="Card number">
              <Input inputMode="numeric" autoComplete="cc-number" />
            </FormField>
            <div className="orbital-block-form-row">
              <FormField name="expiry" label="Expires">
                <Input autoComplete="cc-exp" placeholder="MM/YY" />
              </FormField>
              <FormField name="cvc" label="Security code">
                <Input inputMode="numeric" autoComplete="cc-csc" />
              </FormField>
            </div>
            <FormMessage />
            <FormSubmit fullWidth size="lg">
              Pay {money(total)}
            </FormSubmit>
          </CardContent>
        </Card>
      </Form>

      <Card className="orbital-block-summary">
        <CardHeader>
          <CardTitle as="h2">Your order</CardTitle>
        </CardHeader>
        <CardContent className="orbital-block-stack">
          <ul className="orbital-block-lines">
            {lines.map((line) => (
              <li key={line.id}>
                <div>
                  <strong>{line.name}</strong>
                  <span>{line.detail}</span>
                </div>
                <span>{money(line.price * line.quantity)}</span>
                <div className="orbital-block-quantity" role="group" aria-label={`${line.name} quantity`}>
                  <Button size="icon" variant="outline" aria-label={`Remove one ${line.name}`} disabled={line.quantity === 1} onClick={() => changeQuantity(line.id, -1)}>
                    <MinusIcon size={14} />
                  </Button>
                  <output aria-live="polite">{line.quantity}</output>
                  <Button size="icon" variant="outline" aria-label={`Add one ${line.name}`} onClick={() => changeQuantity(line.id, 1)}>
                    <PlusIcon size={14} />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <form
            className="orbital-block-promo"
            onSubmit={(event) => {
              event.preventDefault();
              const next = code.trim().toUpperCase();
              const known = Object.hasOwn(promoCodes, next);
              setPromo(known ? next : null);
              setPromoError(known ? "" : "That code is not valid.");
            }}
          >
            <Input
              aria-label="Promo code"
              aria-invalid={promoError ? true : undefined}
              aria-describedby={promoError ? "checkout-promo-error" : undefined}
              placeholder="Promo code"
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />
            <Button type="submit" variant="outline">
              Apply
            </Button>
          </form>
          {promoError ? (
            <p id="checkout-promo-error" role="alert" className="orbital-block-error">
              {promoError}
            </p>
          ) : null}
          <dl className="orbital-block-totals">
            <div>
              <dt>Subtotal</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            {promo ? (
              <div>
                <dt>{promo}</dt>
                <dd>-{money(discount)}</dd>
              </div>
            ) : null}
            <div>
              <dt>Delivery</dt>
              <dd>{shipping ? money(shipping) : "Free"}</dd>
            </div>
            <div data-total="">
              <dt>Total</dt>
              <dd>{money(total)}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}
