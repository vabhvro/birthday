import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday Isha! 🎀" },
      { name: "description", content: "A little birthday corner made with love for Isha." },
      { property: "og:title", content: "Happy Birthday Isha! 🎀" },
      { property: "og:description", content: "A little birthday corner made with love for Isha." },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/birthday.html");
  }, []);
  return null;
}
