import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hello World | Alex Alan Nunes",
  description: "Hello World page",
};

export default function HelloWorldPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-pf-bg px-6 text-center text-pf-content">
      <h1 className="text-4xl font-bold">Hello World</h1>
      <p className="mt-4 text-lg">Hello World</p>
    </main>
  );
}
