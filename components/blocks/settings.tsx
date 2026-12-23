"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Combobox,
  Form,
  FormField,
  FormMessage,
  FormSubmit,
  Input,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ToastProvider,
  useToast,
} from "@orbital-lab/react";

const timeZones = [
  { value: "Asia/Seoul", label: "Seoul", description: "UTC+9", group: "Asia", keywords: ["서울", "Korea"] },
  { value: "Asia/Tokyo", label: "Tokyo", description: "UTC+9", group: "Asia", keywords: ["東京", "Japan"] },
  { value: "Asia/Singapore", label: "Singapore", description: "UTC+8", group: "Asia" },
  { value: "Europe/London", label: "London", description: "UTC+0", group: "Europe" },
  { value: "Europe/Berlin", label: "Berlin", description: "UTC+1", group: "Europe" },
  { value: "America/New_York", label: "New York", description: "UTC-5", group: "Americas" },
  { value: "America/Sao_Paulo", label: "São Paulo", description: "UTC-3", group: "Americas", keywords: ["Sao Paulo"] },
];

function ProfileForm() {
  const { toast } = useToast();
  return (
    <Form
      defaultValues={{ name: "Mina Park", email: "mina@example.com", bio: "", timeZone: "Asia/Seoul" }}
      validate={(values) => ({
        name: values.name.trim() ? undefined : "Enter your name.",
        email: /^\S+@\S+\.\S+$/.test(values.email) ? undefined : "Enter an email address, such as name@example.com.",
        bio: values.bio.length > 160 ? "Keep the bio under 160 characters." : undefined,
      })}
      onSubmit={async () => {
        // Replace this delay with your request.
        await new Promise((resolve) => setTimeout(resolve, 700));
        toast({ title: "Profile saved", description: "Your changes are visible to your team.", variant: "success" });
      }}
    >
      <div className="orbital-block-form-row">
        <FormField name="name" label="Name" required>
          <Input autoComplete="name" />
        </FormField>
        <FormField name="email" label="Email" required>
          <Input type="email" autoComplete="email" />
        </FormField>
      </div>
      <FormField name="timeZone" label="Time zone" control="value" description="Used for reports and scheduled messages.">
        <Combobox options={timeZones} searchPlaceholder="Search cities" />
      </FormField>
      <FormField name="bio" label="Bio" description="Up to 160 characters.">
        <Textarea autoResize placeholder="What do you work on?" />
      </FormField>
      <FormMessage />
      <div className="orbital-block-form-actions">
        <FormSubmit>Save profile</FormSubmit>
      </div>
    </Form>
  );
}

export function SettingsBlock() {
  return (
    <ToastProvider>
      <main className="orbital-block-page orbital-block-narrow">
        <div className="orbital-block-heading">
          <div>
            <h1>Settings</h1>
            <p>Manage your profile, notifications, and account.</p>
          </div>
        </div>
        <Tabs defaultValue="profile">
          <TabsList aria-label="Settings sections">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle as="h2">Profile</CardTitle>
                <CardDescription>This information is visible to your team.</CardDescription>
              </CardHeader>
              <CardContent>
                <ProfileForm />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle as="h2">Notifications</CardTitle>
                <CardDescription>Choose what reaches you and how often.</CardDescription>
              </CardHeader>
              <CardContent className="orbital-block-stack">
                <Switch label="Mentions and replies" defaultChecked />
                <Switch label="Order updates" defaultChecked />
                <Switch label="Product news" />
                <RadioGroup label="Email frequency" defaultValue="daily" variant="card">
                  <RadioGroupItem value="instant" label="Right away" description="One email for each event." />
                  <RadioGroupItem value="daily" label="Daily summary" description="One email each morning." />
                  <RadioGroupItem value="never" label="Never" description="Only show notifications in the app." />
                </RadioGroup>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle as="h2">Delete account</CardTitle>
                <CardDescription>Removes your profile and every workspace you own. This cannot be undone.</CardDescription>
              </CardHeader>
              <CardContent>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive">Delete account</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Your profile and two workspaces will be removed permanently. Team members lose access right away.
                    </AlertDialogDescription>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Keep account</AlertDialogCancel>
                      <AlertDialogAction variant="destructive">Delete account</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </ToastProvider>
  );
}
