/**
 * Database webhook on `research_responses` INSERT/UPDATE.
 *
 * Participant answers are not sent to any cloud transcription or translation API.
 * Typed text stays in `text_q*`. Audio stays in Storage (`q*_audio_url`).
 * Transcription and analysis run locally on the researcher's machine.
 */
const corsHeaders: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return json({ ok: true });
  }

  return json({
    ok: true,
    skipped: "local_transcription_only",
    message:
      "Cloud transcription is disabled. Audio and typed answers are stored only; processing happens locally.",
  });
});

function json(data: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
