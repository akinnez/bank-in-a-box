import type { Metadata } from "next";
import LayoutView from "./layoutView";

export const metadata: Metadata = {
  title: "Login - MyJunuvo",
  description: "Login to your account",
};

export default async function CreateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <LayoutView>{children}</LayoutView>;
}
