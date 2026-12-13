import type { Metadata } from "next";
import { AccountView } from "@/components/account/account-view";

export const metadata: Metadata = {
  title: "Mi cuenta",
  description: "Ingresá a tu cuenta TRAZA para ver tus pedidos y datos.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountView />;
}
