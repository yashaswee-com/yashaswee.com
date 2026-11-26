export interface ContactMessage {
  firstname: string;
  lastname: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmission {
  id?: string;
}

export interface ContactProvider {
  submit(message: ContactMessage): Promise<ContactSubmission>;
}

export class ContactConfigurationError extends Error {}

export class ContactProviderError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "ContactProviderError";
  }
}

export class MailchimpContactProvider implements ContactProvider {
  constructor(
    private readonly apiKey: string,
    private readonly dataCenter: string,
    private readonly audienceId: string,
    private readonly request: typeof fetch = fetch
  ) {}

  async submit(message: ContactMessage): Promise<ContactSubmission> {
    const response = await this.request(
      `https://${this.dataCenter}.api.mailchimp.com/3.0/lists/${this.audienceId}/members`,
      {
        method: "POST",
        headers: {
          Authorization: `apikey ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: message.email,
          status: "subscribed",
          merge_fields: {
            FNAME: message.firstname,
            LNAME: message.lastname,
            SUBJECT: message.subject,
            MESSAGE: message.message,
          },
        }),
      }
    );
    const result = (await response.json()) as {
      id?: string;
      detail?: string;
    };

    if (!response.ok) {
      throw new ContactProviderError(
        result.detail || "Contact provider rejected the submission",
        response.status
      );
    }

    return { id: result.id };
  }
}

export class ContactService {
  constructor(private readonly provider: ContactProvider) {}

  submit(message: ContactMessage) {
    return this.provider.submit(message);
  }
}

export function parseContactMessage(value: unknown): ContactMessage {
  if (!isRecord(value)) {
    throw new TypeError("Request body must be an object");
  }

  const message = {
    firstname: readString(value, "firstname"),
    lastname: readString(value, "lastname"),
    email: readString(value, "email"),
    subject: readString(value, "subject"),
    message: readString(value, "message"),
  };

  if (!message.email) {
    throw new TypeError("Email is required");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email)) {
    throw new TypeError("Email is invalid");
  }

  return message;
}

export function createContactService(
  env: NodeJS.ProcessEnv = process.env
): ContactService {
  const { MAILCHIMP_API_KEY, MAILCHIMP_DC, MAILCHIMP_AUDIENCE_ID } = env;

  if (!MAILCHIMP_API_KEY || !MAILCHIMP_DC || !MAILCHIMP_AUDIENCE_ID) {
    throw new ContactConfigurationError(
      "Missing Mailchimp contact provider configuration"
    );
  }

  return new ContactService(
    new MailchimpContactProvider(
      MAILCHIMP_API_KEY,
      MAILCHIMP_DC,
      MAILCHIMP_AUDIENCE_ID
    )
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(record: Record<string, unknown>, key: string): string {
  const value = record[key];
  return typeof value === "string" ? value.trim() : "";
}
