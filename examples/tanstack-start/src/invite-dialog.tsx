import { useState } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  Form,
  FormField,
  FormSubmit,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@orbital-lab/react";

export interface Invitation {
  email: string;
  role: string;
}

export function InviteDialog({ onInvite }: { onInvite: (invitation: Invitation) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Invite</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Invite a teammate</DialogTitle>
        <DialogDescription>They can join as soon as they accept.</DialogDescription>
        <Form
          defaultValues={{ email: "", role: "Editor" }}
          validate={(values) => ({
            email: /^\S+@\S+\.\S+$/.test(values.email) ? undefined : "Enter an email address.",
          })}
          onSubmit={(values) => {
            onInvite(values);
            setOpen(false);
          }}
        >
          <FormField name="email" label="Email" required>
            <Input type="email" autoComplete="off" />
          </FormField>
          <FormField name="role" label="Role" control="value">
            <Select>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Admin">Admin</SelectItem>
                <SelectItem value="Editor">Editor</SelectItem>
                <SelectItem value="Viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
          </FormField>
          <DialogFooter>
            <FormSubmit>Send invitation</FormSubmit>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
