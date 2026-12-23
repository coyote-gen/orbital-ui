<script>
  import { Button } from "@orbital-lab/react";
  import { InviteDialog } from "./invite-dialog.jsx";
  import { react } from "./react.js";

  let members = $state([
    { email: "mina@northwind.com", role: "Admin" },
    { email: "jonas@northwind.com", role: "Editor" },
  ]);
  let dark = $state(false);

  function switchTheme() {
    dark = !dark;
    document.documentElement.dataset.orbitalTheme = dark ? "dark" : "light";
  }
</script>

<main class="team">
  <h1>Team</h1>
  <ul class="members">
    {#each members as member (member.email)}
      <li>
        <span>{member.role}</span>
        <span>{member.email}</span>
      </li>
    {/each}
  </ul>
  <div class="actions">
    <div use:react={[InviteDialog, { onInvite: (invitation) => members.push(invitation) }]}></div>
    <div use:react={[Button, { variant: "outline", onClick: switchTheme, children: dark ? "Light theme" : "Dark theme" }]}></div>
  </div>
</main>
