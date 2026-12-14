const ALLOWED_ACTIONS = new Set([
  "getAppData",
  "submitAttendance",
  "getEmployeeStatus",
  "getAdminData",
  "addEmployee",
  "setEmployeeActive"
]);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400"
        }
      });
    }
    if (request.method !== "POST") return json({ ok: false, message: "Method not allowed." }, 405);
    if (!env.GAS_WEB_APP_URL || !env.SPIDEST_API_KEY) {
      return json({ ok: false, message: "Worker belum dikonfigurasi. Atur GAS_WEB_APP_URL dan SPIDEST_API_KEY." }, 500);
    }

    let body;
    try { body = await request.json(); }
    catch (_) { return json({ ok: false, message: "Format permintaan tidak valid." }, 400); }

    const verifyOnly = body && body.action === "verifyAdmin";
    if (verifyOnly) body.action = "getAdminData";
    if (!body || !ALLOWED_ACTIONS.has(String(body.action || ""))) {
      return json({ ok: false, message: "Aksi API tidak diizinkan." }, 400);
    }

    const upstreamBody = { ...body, apiKey: env.SPIDEST_API_KEY };
    try {
      const upstream = await fetch(env.GAS_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify(upstreamBody)
      });
      const result = await upstream.json();
      if (!upstream.ok || !result || result.ok !== true) {
        return json({
          ok: false,
          message: result && result.message ? result.message : "Apps Script menolak permintaan."
        }, 502);
      }
      if (verifyOnly) {
        return json({ ok: true, data: { ok: true } });
      }
      return json(result);
    } catch (error) {
      return json({
        ok: false,
        message: error && error.message ? error.message : "Tidak dapat menghubungi Apps Script."
      }, 502);
    }
  }
};
