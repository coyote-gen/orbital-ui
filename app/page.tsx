import Link from "next/link";
import { ThemeButton } from "@/components/theme-button";

const screens = [
  { href: "/dashboard", title: "Dashboard", text: "Sidebar, metrics, a chart, a sortable table, and a command menu." },
  { href: "/orders/4821", title: "Order", text: "Delivery progress, refund confirmation, notes, and history." },
  { href: "/inbox", title: "Inbox", text: "Conversations with search, an unread filter, and replies." },
  { href: "/settings", title: "Settings", text: "Profile form, notification choices, and account deletion." },
  { href: "/checkout", title: "Checkout", text: "Address, delivery, card fields, a live total, and promo codes." },
  { href: "/pricing", title: "Pricing", text: "Three plans with monthly and yearly prices." },
  { href: "/login", title: "Log in", text: "Google, GitHub, or email, with validation and server errors." },
  { href: "/signup", title: "Sign up", text: "Account form with live password rules." },
];

export default function Page() {
  return (
    <main className="start">
      <header className="start-header">
        <div>
          <h1>ORBITAL starter</h1>
          <p>
            Each screen is one file in <code>components/blocks</code>. Keep the ones you need, delete the rest, and replace this page.
          </p>
        </div>
        <ThemeButton />
      </header>
      <ul className="screens">
        {screens.map((screen) => (
          <li key={screen.href}>
            <Link href={screen.href}>
              <strong>{screen.title}</strong>
              <span>{screen.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
