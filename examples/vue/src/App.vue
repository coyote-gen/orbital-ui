<script setup>
import { ref } from "vue";
import { Button as ReactButton } from "@orbital-lab/react";
import { fromReact } from "./from-react.js";
import { InviteDialog as ReactInviteDialog } from "./invite-dialog.jsx";

const Button = fromReact(ReactButton);
const InviteDialog = fromReact(ReactInviteDialog);

const members = ref([
  { email: "mina@northwind.com", role: "Admin" },
  { email: "jonas@northwind.com", role: "Editor" },
]);
const dark = ref(false);

function switchTheme() {
  dark.value = !dark.value;
  document.documentElement.dataset.orbitalTheme = dark.value ? "dark" : "light";
}
</script>

<template>
  <main class="team">
    <h1>Team</h1>
    <ul class="members">
      <li v-for="member in members" :key="member.email">
        <span>{{ member.role }}</span>
        <span>{{ member.email }}</span>
      </li>
    </ul>
    <div class="actions">
      <InviteDialog @invite="members.push($event)" />
      <Button variant="outline" :children="dark ? 'Light theme' : 'Dark theme'" @click="switchTheme" />
    </div>
  </main>
</template>
