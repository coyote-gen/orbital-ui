import { useState } from "react";
import { Avatar, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@orbital-lab/react";
import { InviteDialog, type Invitation } from "./invite-dialog";

const people: Invitation[] = [
  { email: "mina@northwind.com", role: "Admin" },
  { email: "jonas@northwind.com", role: "Editor" },
];

function switchTheme() {
  const root = document.documentElement;
  root.dataset.orbitalTheme = root.dataset.orbitalTheme === "dark" ? "light" : "dark";
}

export function Team() {
  const [members, setMembers] = useState(people);
  return (
    <main className="team">
      <Card>
        <CardHeader>
          <CardTitle as="h1">Team</CardTitle>
          <CardDescription>People who can open this workspace.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="members">
            {members.map((member) => (
              <li key={member.email}>
                <Avatar size="sm" fallback={member.email.slice(0, 2).toUpperCase()} alt="" />
                <span>{member.email}</span>
                <Badge variant="outline">{member.role}</Badge>
              </li>
            ))}
          </ul>
          <div className="actions">
            <InviteDialog onInvite={(invitation) => setMembers((current) => [...current, invitation])} />
            <Button variant="outline" onClick={switchTheme}>
              Switch theme
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
