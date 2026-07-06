import { MasterclassNav } from "@/components/layout/MasterclassNav";

export default function MasterclassLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MasterclassNav />
      {children}
    </>
  );
}
