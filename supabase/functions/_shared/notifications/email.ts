export interface ResendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  from?: string;
  idempotencyKey?: string;
}

export async function sendResendEmail({
  to,
  subject,
  html,
  text,
  from = "SimpleFlow <onboarding@resend.dev>",
  idempotencyKey,
}: ResendEmailOptions): Promise<void> {
  const apiKey = Deno.env.get("RESEND_API_KEY");

  if (!apiKey) {
    throw new Error("Resend configuration is missing");
  }

  if (
    idempotencyKey !== undefined &&
    (idempotencyKey.length < 1 || idempotencyKey.length > 256)
  ) {
    throw new Error("Invalid Resend idempotency key");
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };

  if (idempotencyKey) {
    headers["Idempotency-Key"] = idempotencyKey;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers,
    body: JSON.stringify({
      from,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      text,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Email delivery failed: ${response.status}`);
  }
}
