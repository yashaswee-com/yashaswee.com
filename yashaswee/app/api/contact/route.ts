import { NextRequest, NextResponse } from "next/server";

import {
  ContactConfigurationError,
  ContactProviderError,
  createContactProvider,
  parseContactMessage,
} from "@/lib/contact/contact-service";

export async function POST(request: NextRequest) {
  let message;

  try {
    message = parseContactMessage(await request.json());
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Invalid request";
    return NextResponse.json({ error: detail }, { status: 400 });
  }

  try {
    const submission = await createContactProvider().submit(message);
    return NextResponse.json(
      { message: "Contact form submitted successfully", data: submission },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof ContactConfigurationError) {
      console.error(error.message);
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    if (error instanceof ContactProviderError) {
      console.error("Contact provider error:", error.message);
      return NextResponse.json(
        { error: error.message },
        { status: error.status >= 500 ? 502 : 400 }
      );
    }

    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
