import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Advent of Code Solutions" },
    { name: "description", content: "Run Advent of Code solutions in your browser with your own puzzle input." },
  ];
}

export default function Home() {
  return <Welcome />;
}
