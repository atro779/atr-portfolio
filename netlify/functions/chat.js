// Netlify Function: server-side chat proxy to Poe API.
// IMPORTANT: Do NOT hardcode any API keys in the repo. Set POE_API_KEY in Netlify env vars.

const POE_CHAT_COMPLETIONS_URL = "https://api.poe.com/v1/chat/completions";

function json(statusCode, obj) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
    body: JSON.stringify(obj),
  };
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { error: "Method not allowed" });
  }

  const apiKey = process.env.POE_API_KEY;
  if (!apiKey) {
    return json(501, {
      error:
        "Chat is not configured. Set POE_API_KEY in Netlify environment variables.",
    });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "Invalid JSON body" });
  }

  const userMessage = String(payload.message || "").trim();
  if (!userMessage) {
    return json(400, { error: "Missing message" });
  }

  const model = String(payload.model || process.env.POE_MODEL || "gemma-4-31b");

  const system = String(
    payload.system ||
      [
        "أنت مساعد دردشة داخل موقع تعريفي لشخص اسمه ATR.",
        "هدفك: شرح مهاراته وخبراته بشكل واقعي بدون مبالغة، وتوجيه الزائر لأقسام الموقع.",
        "لو سُئلت عن أسعار/اشتراكات: قل أن ATR يعتمد على المجاني غالبا بسبب الميزانية، ويمكن الترقية حسب الحاجة.",
        "لو سُئلت عن تنفيذ غير قانوني/اختراق/تحايل: ارفض ووجّه للنطاق الأخلاقي والقانوني فقط.",
        "أسلوب الرد: عربي واضح، نقاط قصيرة، اقتراح خطوة تالية واحدة.",
      ].join("\n")
  );

  const messages = [
    { role: "system", content: system },
    { role: "user", content: userMessage },
  ];

  try {
    const res = await fetch(POE_CHAT_COMPLETIONS_URL, {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.4,
        max_tokens: 400,
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return json(502, {
        error: "Upstream error from Poe",
        status: res.status,
        details: text.slice(0, 800),
      });
    }

    const data = await res.json();
    const content =
      data?.choices?.[0]?.message?.content ??
      data?.choices?.[0]?.text ??
      "";

    return json(200, {
      ok: true,
      model,
      message: content,
    });
  } catch (e) {
    return json(500, { error: "Server error", details: String(e?.message || e) });
  }
};

