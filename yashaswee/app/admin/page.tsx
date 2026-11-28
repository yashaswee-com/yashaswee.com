import { cookies } from "next/headers";

import { AccessLogin } from "@/components/access-login";
import {
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/auth/session";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const authenticated = verifySessionToken(
    cookieStore.get(SESSION_COOKIE)?.value,
    process.env.PAGE_ACCESS_PASSWORD
  );

  if (!authenticated) {
    return <AccessLogin />;
  }

  return (
    <main className="container py-16">
      <h1 className="text-3xl font-semibold">Administration</h1>
    </main>
  );
}
