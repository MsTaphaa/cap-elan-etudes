export const dynamic = "force-dynamic";

const allowedStages = ["starting", "building", "submitted"];
const allowedChoices = ["yes", "no"];

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  const stage = text(body.stage, 20);
  const choicesReady = text(body.choicesReady, 10);
  const visa = text(body.visa, 10);
  const recommendation = text(body.recommendation, 60);

  if (!allowedStages.includes(stage) || !allowedChoices.includes(choicesReady) || !allowedChoices.includes(visa) || !recommendation) {
    return Response.json({ error: "Réponses du diagnostic invalides." }, { status: 400 });
  }

  const webhookUrl = process.env.CRM_LEAD_WEBHOOK_URL;
  const webhookSecret = process.env.CRM_LEAD_WEBHOOK_SECRET;

  // Fire-and-forget enrichment: a webhook failure must never block or worry
  // the visitor, whose next step is opening WhatsApp anyway.
  if (webhookUrl && webhookSecret) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${webhookSecret}`,
        },
        body: JSON.stringify({ stage, choicesReady, visa, recommendation }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        console.error(`Lead webhook rejected the payload (HTTP ${response.status}).`);
      }
    } catch (error) {
      console.error("Lead webhook unreachable.", error);
    }
  }

  return Response.json({ ok: true });
}
