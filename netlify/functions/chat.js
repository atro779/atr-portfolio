// Netlify Function: server-side chat proxy to Poe.
// Keep POE_API_KEY and the system prompt on the server; never ship secrets to the browser.

const POE_CHAT_COMPLETIONS_URL = "https://api.poe.com/v1/chat/completions";
const MAX_MESSAGE_CHARS = 1200;
const MAX_BODY_BYTES = 8192;

function json(statusCode, obj) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
    body: JSON.stringify(obj),
  };
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { error: "الطريقة غير مسموحة." });
  }

  const bodyBytes = Buffer.byteLength(event.body || "", "utf8");
  if (bodyBytes > MAX_BODY_BYTES) {
    return json(413, { error: "حجم الطلب أكبر من المسموح." });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "صيغة الطلب غير صحيحة." });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return json(400, { error: "بيانات الطلب غير صالحة." });
  }

  const userMessage =
    typeof payload.message === "string" ? payload.message.trim() : "";

  if (!userMessage) {
    return json(400, { error: "اكتب سؤالاً أولاً." });
  }
  if (userMessage.length > MAX_MESSAGE_CHARS) {
    return json(413, { error: "السؤال طويل جداً. اختصره ثم حاول مجدداً." });
  }

  const apiKey = process.env.POE_API_KEY;
  if (!apiKey) {
    return json(503, { error: "المساعد غير مهيأ حالياً." });
  }

  // The browser cannot override the system prompt or select an arbitrary upstream model.
  const model = String(process.env.POE_MODEL || "gemma-4-31b");
  const system = [
    "أنت مساعد داخل الموقع التعريفي ATR.",
    "اشرح المشاريع والمجالات المذكورة في الموقع بدقة، ولا تخترع إنجازات أو شهادات أو أرقاماً.",
    "ميّز دائماً بين المشروع الشخصي، والدراسة التقنية لمشروع خارجي، والتجربة قيد التطوير.",
    "لا تدّعِ أن ATR محترف معتمد أو مختص متقدم ما لم توجد معلومة موثقة بذلك.",
    "لا تطلب من الزائر كلمات مرور أو مفاتيح API أو بيانات شخصية حساسة.",
    "في طلبات الاختراق أو التحايل غير المصرح بها، ارفض المساعدة التنفيذية ووجّه إلى الاختبار المصرح به.",
    "أجب بالعربية الواضحة والمختصرة، مع اقتراح خطوة تالية واحدة عند الحاجة.",
  ].join("\n");

  try {
    const response = await fetch(POE_CHAT_COMPLETIONS_URL, {
      method: "POST",
      headers: {
        authorization: "Bearer " + apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: system },
          { role: "user", content: userMessage },
        ],
        temperature: 0.35,
        max_tokens: 450,
      }),
    });

    if (!response.ok) {
      // Do not expose upstream response bodies or internal provider details to visitors.
      return json(502, { error: "تعذر الحصول على رد من المساعد حالياً." });
    }

    const data = await response.json();
    const content =
      data?.choices?.[0]?.message?.content ??
      data?.choices?.[0]?.text ??
      "";

    const message = typeof content === "string" ? content.trim() : "";
    if (!message) {
      return json(502, { error: "وصل رد فارغ من المساعد. حاول بصياغة أخرى." });
    }

    return json(200, { ok: true, message });
  } catch {
    return json(502, { error: "حدث خطأ أثناء الاتصال بالمساعد." });
  }
};
