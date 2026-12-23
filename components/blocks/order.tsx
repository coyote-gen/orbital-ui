"use client";

import * as React from "react";
import { EllipsisIcon } from "@orbital-lab/icons";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Textarea,
} from "@orbital-lab/react";

export interface OrderEvent {
  title: string;
  time: string;
}

export interface OrderBlockProps {
  /** Refund the order. */
  onRefund?: () => void;
  /** Called with the new note. */
  onAddNote?: (note: string) => void;
  onPrint?: () => void;
  onDuplicate?: () => void;
}

const items = [
  { name: "Walnut shelf", detail: "90 cm", quantity: 1, total: "$148.00" },
  { name: "Desk lamp", detail: "Brass", quantity: 2, total: "$178.00" },
  { name: "Wool throw", detail: "Oat", quantity: 1, total: "$64.00" },
];

const steps = ["Paid", "Packed", "Shipped", "Delivered"];
const currentStep = 2;

const history: OrderEvent[] = [
  { title: "Handed to the courier", time: "Dec 22, 4:12 pm" },
  { title: "Packed by Jonas Weber", time: "Dec 22, 11:30 am" },
  { title: "Payment received", time: "Dec 21, 9:04 pm" },
];

export function OrderBlock({ onRefund, onAddNote, onPrint, onDuplicate }: OrderBlockProps) {
  const [refunded, setRefunded] = React.useState(false);
  const [events, setEvents] = React.useState(history);
  const [note, setNote] = React.useState("");
  const record = (title: string) => setEvents((current) => [{ title, time: "Just now" }, ...current]);

  return (
    <main className="orbital-block-page orbital-block-order">
      <header className="orbital-block-heading">
        <div>
          <div className="orbital-block-title">
            <h1>Order 4821</h1>
            <Badge variant={refunded ? "secondary" : "success"}>{refunded ? "Refunded" : "Paid"}</Badge>
          </div>
          <p>Placed Dec 21, 2026 in the online store</p>
        </div>
        <div className="orbital-block-title">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" disabled={refunded}>
                Refund
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Refund $390.00?</AlertDialogTitle>
              <AlertDialogDescription>The money returns to the card ending in 4242 within 5 days. This cannot be undone.</AlertDialogDescription>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep payment</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    setRefunded(true);
                    record("Refunded $390.00");
                    onRefund?.();
                  }}
                >
                  Refund $390.00
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" aria-label="More actions">
                <EllipsisIcon size={18} strokeWidth={3} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => onPrint?.()}>Print packing slip</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onDuplicate?.()}>Duplicate order</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <ol className="orbital-block-steps" aria-label="Delivery progress">
        {steps.map((step, index) => (
          <li key={step} data-done={index <= currentStep ? "" : undefined} aria-current={index === currentStep ? "step" : undefined}>
            {step}
          </li>
        ))}
      </ol>

      <div className="orbital-block-columns">
        <div className="orbital-block-stack">
          <Card>
            <CardHeader>
              <CardTitle as="h2">Items</CardTitle>
            </CardHeader>
            <CardContent className="orbital-block-stack">
              <ul className="orbital-block-lines">
                {items.map((item) => (
                  <li key={item.name}>
                    <div>
                      <strong>{item.name}</strong>
                      <span>
                        {item.detail}, quantity {item.quantity}
                      </span>
                    </div>
                    <span>{item.total}</span>
                  </li>
                ))}
              </ul>
              <dl className="orbital-block-totals">
                <div>
                  <dt>Delivery</dt>
                  <dd>Free</dd>
                </div>
                <div data-total="">
                  <dt>Total</dt>
                  <dd>$390.00</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle as="h2">History</CardTitle>
            </CardHeader>
            <CardContent className="orbital-block-stack">
              <form
                className="orbital-block-stack"
                onSubmit={(event) => {
                  event.preventDefault();
                  const text = note.trim();
                  if (!text) return;
                  record(`Note: ${text}`);
                  onAddNote?.(text);
                  setNote("");
                }}
              >
                <Textarea aria-label="Note for your team" placeholder="Leave a note for your team" autoResize rows={2} value={note} onChange={(event) => setNote(event.target.value)} />
                <div className="orbital-block-form-actions">
                  <Button type="submit" size="sm" variant="outline" disabled={!note.trim()}>
                    Add note
                  </Button>
                </div>
              </form>
              <ol className="orbital-block-timeline">
                {events.map((event, index) => (
                  <li key={events.length - index}>
                    <strong>{event.title}</strong>
                    <span>{event.time}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        <Card className="orbital-block-summary">
          <CardHeader>
            <CardTitle as="h2">Customer</CardTitle>
          </CardHeader>
          <CardContent className="orbital-block-stack">
            <div className="orbital-block-person">
              <Avatar fallback="AO" alt="" />
              <div>
                <strong>Amara Okafor</strong>
                <span>6 orders since 2024</span>
              </div>
            </div>
            <dl className="orbital-block-details">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:amara@example.com">amara@example.com</a>
                </dd>
              </div>
              <div>
                <dt>Ship to</dt>
                <dd>
                  14 Harbour Street
                  <br />
                  Bristol BS1 4RN
                </dd>
              </div>
              <div>
                <dt>Tracking</dt>
                <dd>
                  <a href="#tracking">NW 2048 1177 GB</a>
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
