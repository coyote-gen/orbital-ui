"use client";

import * as React from "react";
import { ChevronLeftIcon, SearchIcon } from "@orbital-lab/icons";
import {
  Avatar,
  Badge,
  Button,
  Empty,
  Input,
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
} from "@orbital-lab/react";

export interface InboxMessage {
  from: "customer" | "team";
  text: string;
  time: string;
}

export interface InboxThread {
  id: string;
  name: string;
  initials: string;
  subject: string;
  topic: string;
  unread?: boolean;
  messages: InboxMessage[];
}

export interface InboxBlockProps {
  threads?: InboxThread[];
  /** Called with the conversation id and the reply text. */
  onReply?: (id: string, text: string) => void;
}

const sampleThreads: InboxThread[] = [
  {
    id: "1",
    name: "Amara Okafor",
    initials: "AO",
    subject: "Shelf arrived with a scratch",
    topic: "Order 4821",
    unread: true,
    messages: [
      { from: "customer", text: "Hi, the walnut shelf came today. It looks great, but there is a long scratch on the left side.", time: "9:42 am" },
      { from: "customer", text: "Could you send a replacement, or should I return it first?", time: "9:43 am" },
    ],
  },
  {
    id: "2",
    name: "Lucas Moreau",
    initials: "LM",
    subject: "Changing the delivery address",
    topic: "Order 4817",
    unread: true,
    messages: [{ from: "customer", text: "I moved last week. Can you send the lamp to my new address in Lyon instead?", time: "8:15 am" }],
  },
  {
    id: "3",
    name: "Hana Sato",
    initials: "HS",
    subject: "Is the oat throw coming back?",
    topic: "Stock",
    messages: [
      { from: "customer", text: "I missed the oat wool throw. Will you have it again before February?", time: "Yesterday" },
      { from: "team", text: "Yes, 40 of them land on January 12. I can hold one for you.", time: "Yesterday" },
      { from: "customer", text: "Please do. Thank you!", time: "Yesterday" },
    ],
  },
  {
    id: "4",
    name: "Peter Lindqvist",
    initials: "PL",
    subject: "Invoice for our office",
    topic: "Billing",
    messages: [{ from: "customer", text: "We need an invoice with our VAT number for the six stools.", time: "Monday" }],
  },
];

export function InboxBlock({ threads: initialThreads = sampleThreads, onReply }: InboxBlockProps) {
  const [threads, setThreads] = React.useState(initialThreads);
  const [selected, setSelected] = React.useState(initialThreads[0]?.id);
  const [reading, setReading] = React.useState(false);
  const [filter, setFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [reply, setReply] = React.useState("");
  const titleRef = React.useRef<HTMLHeadingElement>(null);
  const listRef = React.useRef<HTMLUListElement>(null);

  const search = query.trim().toLowerCase();
  const visible = threads.filter(
    (thread) => (filter === "all" || thread.unread) && (!search || `${thread.name} ${thread.subject} ${thread.topic}`.toLowerCase().includes(search)),
  );
  const current = threads.find((thread) => thread.id === selected);
  const unread = threads.filter((thread) => thread.unread).length;

  const update = (id: string, change: (thread: InboxThread) => InboxThread) =>
    setThreads((list) => list.map((thread) => (thread.id === id ? change(thread) : thread)));

  const open = (id: string) => {
    if (id !== selected) setReply("");
    setSelected(id);
    setReading(true);
    update(id, (thread) => ({ ...thread, unread: false }));
    requestAnimationFrame(() => titleRef.current?.focus());
  };

  return (
    <main className="orbital-block-inbox" data-reading={reading ? "" : undefined}>
      <section className="orbital-block-inbox-list" aria-labelledby="inbox-title">
        <header>
          <div className="orbital-block-title">
            <h1 id="inbox-title">Inbox</h1>
            {unread ? <Badge>{unread} unread</Badge> : null}
          </div>
          <Input type="search" aria-label="Search conversations" placeholder="Search conversations" value={query} onChange={(event) => setQuery(event.target.value)} />
          <ToggleGroup aria-label="Show" size="sm" value={filter} onValueChange={(next) => next && setFilter(next)}>
            <ToggleGroupItem value="all">All</ToggleGroupItem>
            <ToggleGroupItem value="unread">Unread</ToggleGroupItem>
          </ToggleGroup>
        </header>
        {visible.length ? (
          <ul ref={listRef}>
            {visible.map((thread) => (
              <li key={thread.id}>
                <button type="button" data-thread={thread.id} aria-current={thread.id === selected ? "true" : undefined} onClick={() => open(thread.id)}>
                  <Avatar fallback={thread.initials} alt="" size="sm" />
                  <span>
                    <strong>{thread.name}</strong>
                    <span>{thread.subject}</span>
                  </span>
                  <time>{thread.messages.at(-1)?.time}</time>
                  {thread.unread ? <span className="orbital-block-unread" role="img" aria-label="Unread" /> : null}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <Empty icon={<SearchIcon />} title="No conversations" description="Try another search or show all." />
        )}
      </section>

      {current ? (
        <section className="orbital-block-inbox-thread" aria-labelledby="thread-title">
          <header>
            <Button
              size="icon"
              variant="ghost"
              className="orbital-block-inbox-back"
              aria-label="Back to conversations"
              onClick={() => {
                setReading(false);
                requestAnimationFrame(() => listRef.current?.querySelector<HTMLElement>(`[data-thread="${CSS.escape(current.id)}"]`)?.focus());
              }}
            >
              <ChevronLeftIcon />
            </Button>
            <div>
              <h2 id="thread-title" ref={titleRef} tabIndex={-1}>
                {current.subject}
              </h2>
              <p>{current.name}</p>
            </div>
            <Badge variant="outline">{current.topic}</Badge>
          </header>
          <ol className="orbital-block-messages" aria-live="polite">
            {current.messages.map((message, index) => (
              <li key={index} data-from={message.from}>
                <p>{message.text}</p>
                <span>
                  {message.from === "team" ? "You" : current.name}, {message.time}
                </span>
              </li>
            ))}
          </ol>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const text = reply.trim();
              if (!text) return;
              update(current.id, (thread) => ({ ...thread, messages: [...thread.messages, { from: "team", text, time: "Just now" }] }));
              onReply?.(current.id, text);
              setReply("");
            }}
          >
            <Textarea aria-label={`Reply to ${current.name}`} placeholder={`Reply to ${current.name}`} autoResize rows={2} value={reply} onChange={(event) => setReply(event.target.value)} />
            <Button type="submit" disabled={!reply.trim()}>
              Send
            </Button>
          </form>
        </section>
      ) : null}
    </main>
  );
}
