import { Metadata } from "next";

import { generateMetadata as generateSiteMetadata } from "@/lib/config";

export const metadata: Metadata = generateSiteMetadata({
  title: "Admin Dashboard",
  description: "Protected admin dashboard for Yashaswee Kesharwani's portfolio",
  path: "/admin",
});

export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Admin Dashboard</h1>
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          <p className="font-semibold">Success!</p>
          <p>You have successfully accessed the protected admin page.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Page Protection</h2>
            <p className="text-gray-600">
              This page is protected by the password system. Only users with the
              correct password can access it.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Configuration</h2>
            <p className="text-gray-600">
              To protect other pages, add them to the{" "}
              <code className="bg-gray-100 px-2 py-1 rounded">
                protectedRoutes
              </code>{" "}
              object in{" "}
              <code className="bg-gray-100 px-2 py-1 rounded">
                lib/config.ts
              </code>
              .
            </p>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">How to Use</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>
              Add the route to{" "}
              <code className="bg-gray-200 px-2 py-1 rounded">
                protectedRoutes
              </code>{" "}
              in{" "}
              <code className="bg-gray-200 px-2 py-1 rounded">
                lib/config.ts
              </code>
            </li>
            <li>
              Set the{" "}
              <code className="bg-gray-200 px-2 py-1 rounded">
                PAGE_ACCESS_PASSWORD
              </code>{" "}
              environment variable
            </li>
            <li>
              Users will be prompted for a password when accessing protected
              routes
            </li>
            <li>
              Authentication persists for 1 hour via secure HTTP-only cookies
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
