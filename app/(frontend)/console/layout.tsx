import ConsoleNav from "@/components/consoleComponents/ConsoleNav";


export default function ConsoleLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
        <main>
            <ConsoleNav />
          {children}
        </main>
    );
  }