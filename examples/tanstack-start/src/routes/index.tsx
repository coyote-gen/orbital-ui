import { createFileRoute } from "@tanstack/react-router";
import { Team } from "../team";

export const Route = createFileRoute("/")({ component: Team });
