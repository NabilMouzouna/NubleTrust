import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold text-white">Welcome to Nuble Trust</h1>
      <p>Open source authentication and authorization Solution</p>
      <div className="flex flex-row gap-4 mt-4">
        <Link href="/console" className="bg-primary text-white px-4 py-2 rounded-md">Get Started</Link>
      <Link href="/docs" className="bg-secondary text-white px-4 py-2 rounded-md">Docs</Link>
      </div>
    </div>
  );
}
