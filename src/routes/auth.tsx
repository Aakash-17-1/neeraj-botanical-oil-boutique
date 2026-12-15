import { createFileRoute } from "@tanstack/react-router";
import { AuthPanel } from "@/components/AuthPanel";
import { PageHeader } from "@/components/Layout";
import { metaFor } from "@/components/InfoPage";

export const Route = createFileRoute("/auth")({
  head: () => metaFor("/auth", "Sign In & Sign Up — Neeraj Essential Oil", "Sign in or create your Neeraj Essential Oil account."),
  component: () => <><PageHeader title="Your Neeraj account" /><section className="container-x py-10 sm:py-14"><div className="mx-auto max-w-md"><AuthPanel /></div></section></>,
});