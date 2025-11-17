import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { firstname, lastname, email, subject, message } =
      await request.json();

    // Validate required fields
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Get environment variables
    const mailchimpApiKey = process.env.MAILCHIMP_API_KEY;
    const mailchimpDc = process.env.MAILCHIMP_DC;
    const mailchimpAudienceId = process.env.MAILCHIMP_AUDIENCE_ID;

    if (!mailchimpApiKey || !mailchimpDc || !mailchimpAudienceId) {
      console.error("Missing Mailchimp environment variables");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Add subscriber to Mailchimp
    const response = await fetch(
      `https://${mailchimpDc}.api.mailchimp.com/3.0/lists/${mailchimpAudienceId}/members`,
      {
        method: "POST",
        headers: {
          Authorization: `apikey ${mailchimpApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: email,
          status: "subscribed",
          merge_fields: {
            FNAME: firstname || "",
            LNAME: lastname || "",
            SUBJECT: subject || "",
            MESSAGE: message || "",
          },
        }),
      }
    );

    const data = await response.json();

    if (response.status >= 400) {
      console.error("Mailchimp API error:", data);
      return NextResponse.json(
        { error: data.detail || "Failed to subscribe to mailing list" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: "Contact form submitted successfully", data },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
