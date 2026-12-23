"use client";

import * as React from "react";
import { ActivityIcon, BoxIcon, HomeIcon, PlusIcon, SearchIcon, SettingsIcon, UsersIcon } from "@orbital-lab/icons";
import {
  AreaChart,
  Avatar,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
  DataTable,
  Kbd,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
  Sparkline,
  ToggleGroup,
  ToggleGroupItem,
} from "@orbital-lab/react";

const navigation = [
  { label: "Overview", icon: <HomeIcon />, active: true },
  { label: "Orders", icon: <BoxIcon />, badge: "12" },
  { label: "Customers", icon: <UsersIcon /> },
  { label: "Activity", icon: <ActivityIcon /> },
];

const metrics = [
  { label: "Revenue", value: "$48,290", change: "+12.4%", tone: "success", trend: [18, 22, 20, 27, 25, 31, 34, 33, 40] },
  { label: "Orders", value: "1,284", change: "+8.1%", tone: "success", trend: [12, 14, 13, 17, 16, 19, 18, 22, 24] },
  { label: "Refund rate", value: "0.8%", change: "-0.3%", tone: "success", trend: [9, 8, 8, 7, 7, 6, 6, 5, 4] },
  { label: "Response time", value: "3h 12m", change: "+18m", tone: "warning", trend: [6, 7, 6, 8, 9, 8, 10, 11, 12] },
] as const;

const revenue = Array.from({ length: 30 }, (_, index) => ({
  date: `Nov ${index + 1}`,
  online: Math.round(980 + index * 24 + Math.sin(index / 2.2) * 260),
  retail: Math.round(620 + index * 9 + Math.cos(index / 2.8) * 170),
}));

const orders = [
  { id: "4821", customer: "Mina Park", status: "Paid", total: 248, date: "Nov 30" },
  { id: "4820", customer: "Jonas Weber", status: "Shipped", total: 96, date: "Nov 30" },
  { id: "4819", customer: "Amara Obi", status: "Paid", total: 512, date: "Nov 29" },
  { id: "4818", customer: "Lucas Silva", status: "Refunded", total: 74, date: "Nov 29" },
  { id: "4817", customer: "Hana Sato", status: "Shipped", total: 189, date: "Nov 28" },
  { id: "4816", customer: "Elena Rossi", status: "Paid", total: 330, date: "Nov 28" },
];

const statusTone = { Paid: "success", Shipped: "secondary", Refunded: "outline" } as const;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function DashboardBlock() {
  const [range, setRange] = React.useState("30");
  const [commandOpen, setCommandOpen] = React.useState(false);

  return (
    <SidebarProvider>
      <Sidebar label="Main navigation">
        <SidebarHeader>
          <div className="orbital-block-brand">
            <span aria-hidden="true">N</span>
            <strong>Northwind</strong>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup label="Store">
            {navigation.map((item) => (
              <SidebarItem key={item.label} href={`#${item.label.toLowerCase()}`} icon={item.icon} badge={item.badge} active={item.active} onClick={(event) => event.preventDefault()}>
                {item.label}
              </SidebarItem>
            ))}
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <ul>
            <SidebarItem icon={<SettingsIcon />}>Settings</SidebarItem>
          </ul>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="orbital-block-topbar">
          <SidebarTrigger />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#store" onClick={(event) => event.preventDefault()}>
                  Store
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Overview</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="orbital-block-topbar-actions">
            <Button variant="outline" size="sm" startIcon={<SearchIcon />} endIcon={<Kbd keys={["Ctrl", "J"]} />} onClick={() => setCommandOpen(true)}>
              Search
            </Button>
            <Avatar fallback="MP" alt="Mina Park" size="sm" />
          </div>
        </header>

        <main className="orbital-block-page">
          <div className="orbital-block-heading">
            <div>
              <h1>Overview</h1>
              <p>Sales and orders across every channel.</p>
            </div>
            <Button startIcon={<PlusIcon />}>New order</Button>
          </div>

          <div className="orbital-block-metrics">
            {metrics.map((metric) => (
              <Card key={metric.label}>
                <div className="orbital-block-metric">
                  <span>{metric.label}</span>
                  <Badge variant={metric.tone === "success" ? "secondary" : "outline"}>{metric.change}</Badge>
                  <strong>{metric.value}</strong>
                  <Sparkline values={[...metric.trend]} />
                </div>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader className="orbital-block-card-header">
              <div>
                <CardTitle as="h2">Revenue</CardTitle>
                <CardDescription>Online and retail sales by day</CardDescription>
              </div>
              <ToggleGroup aria-label="Date range" size="sm" value={range} onValueChange={setRange}>
                <ToggleGroupItem value="7">7 days</ToggleGroupItem>
                <ToggleGroupItem value="14">14 days</ToggleGroupItem>
                <ToggleGroupItem value="30">30 days</ToggleGroupItem>
              </ToggleGroup>
            </CardHeader>
            <CardContent>
              <AreaChart
                key={range}
                label="Revenue by day"
                data={revenue.slice(-Number(range))}
                xKey="date"
                series={[
                  { key: "online", label: "Online" },
                  { key: "retail", label: "Retail", color: "var(--orbital-color-chart-3)" },
                ]}
                formatValue={(value) => currency.format(value)}
                height={260}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle as="h2">Recent orders</CardTitle>
              <CardDescription>Sort a column or filter by customer</CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                aria-label="Recent orders"
                data={orders}
                getRowId={(row) => row.id}
                pageSize={5}
                columns={[
                  { id: "id", header: "Order", accessor: "id", sortable: true },
                  { id: "customer", header: "Customer", accessor: "customer", sortable: true },
                  {
                    id: "status",
                    header: "Status",
                    accessor: "status",
                    cell: (row) => <Badge variant={statusTone[row.status as keyof typeof statusTone]}>{row.status}</Badge>,
                  },
                  { id: "date", header: "Date", accessor: "date" },
                  { id: "total", header: "Total", accessor: "total", sortable: true, align: "end", cell: (row) => currency.format(row.total) },
                ]}
              />
            </CardContent>
          </Card>
        </main>
      </SidebarInset>

      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen} shortcut="j" label="Search the store">
        <CommandInput placeholder="Search pages and actions" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Go to">
            {navigation.map((item) => (
              <CommandItem key={item.label} onSelect={() => setCommandOpen(false)}>
                {item.icon}
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => setCommandOpen(false)}>
              <PlusIcon />
              New order
              <CommandShortcut>N</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </SidebarProvider>
  );
}
