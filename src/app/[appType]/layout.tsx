import { notFound } from "next/navigation";
import LayoutView from "./layoutView";

type LayoutParams = Promise<{ appType: string }>;

export default async function RootAccountLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LayoutParams;
}) {
  const { appType } = await params;

  // Final runtime check
  if (!["customer", "savings", "fixed"].includes(appType)) {
    notFound();
  }

  return <LayoutView>{children}</LayoutView>;
}
