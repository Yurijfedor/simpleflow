export interface TelegramMessageOptions {
  chatId?: string;
  text: string;
  parseMode?: "HTML" | "MarkdownV2";
}

export async function sendTelegramMessage({
  chatId,
  text,
  parseMode = "HTML",
}: TelegramMessageOptions): Promise<void> {
  const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
  const targetChatId = chatId ?? Deno.env.get("TELEGRAM_CHAT_ID");

  if (!botToken || !targetChatId) {
    throw new Error("Telegram configuration is missing");
  }

  const response = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: targetChatId,
        text,
        parse_mode: parseMode,
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(10000),
    },
  );

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(
      `Telegram delivery failed: ${result.error_code ?? response.status}`,
    );
  }
}
