/**
 * Formerly sent screening audio to OpenAI Whisper.
 * Disabled: participant audio is not sent to any cloud model.
 */
const corsHeaders: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return json({ ok: true });
  }

  return json(
    {
      ok: true,
      skipped: "local_transcription_only",
      message: "Cloud transcription is disabled.",
    },
    200
  );
});

function json(data: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
