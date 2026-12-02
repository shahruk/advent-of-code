import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Advent of Code 2026" }, { name: "description", content: "Welcome to React Router!" }];
}

export default function Home() {
  return <Welcome />;
}
