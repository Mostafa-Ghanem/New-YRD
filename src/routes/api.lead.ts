import { createFileRoute } from "@tanstack/react-router";

type LeadPayload = {
  name?: string;
  phone?: string;
  email?: string;
  company?: string;
  area?: string;
  address?: string;
  message?: string;
  service?: "Design" | "Implementation";
  landingPage?: string;
  adGroup?: string;
  website?: string;
  attribution?: Record<string, string>;
};

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });

const clean = (value: unknown, max = 300) =>
  String(value ?? "").replace(/[<>]/g, "").trim().slice(0, max);

export const Route = createFileRoute("/api/lead")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const requestUrl = new URL(request.url);
        const origin = request.headers.get("origin");
        if (origin) {
          try {
            if (new URL(origin).host !== requestUrl.host) return jsonResponse({ ok: false }, 403);
          } catch {
            return jsonResponse({ ok: false }, 403);
          }
        }

        let body: LeadPayload;
        try {
          body = (await request.json()) as LeadPayload;
        } catch {
          return jsonResponse({ ok: false, message: "Invalid request." }, 400);
        }

        // Honeypot: return a neutral success without forwarding bot submissions.
        if (clean(body.website, 120)) return jsonResponse({ ok: true });

        const name = clean(body.name, 100);
        const phone = clean(body.phone, 30);
        const email = clean(body.email, 120);
        const area = clean(body.area, 40);
        const company = clean(body.company, 120);
        const address = clean(body.address, 180);
        const message = clean(body.message, 1200);
        const landingPage = clean(body.landingPage, 160);
        const adGroup = clean(body.adGroup, 160);
        const service = body.service === "Implementation" ? "Implementation" : "Design";

        if (name.length < 2 || phone.length < 6 || !/^\S+@\S+\.\S+$/.test(email) || !area) {
          return jsonResponse({ ok: false, message: "Please complete the required fields." }, 422);
        }

        const attribution = Object.entries(body.attribution || {})
          .filter(([, value]) => clean(value, 200))
          .map(([key, value]) => `${clean(key, 40)}: ${clean(value, 200)}`)
          .join("\n");

        const requirements = [
          company ? `Company: ${company}` : "",
          landingPage ? `Landing page: ${landingPage}` : "",
          adGroup ? `Google Ads ad group: ${adGroup}` : "",
          message ? `Project notes: ${message}` : "",
          attribution ? `Attribution:\n${attribution}` : "",
        ].filter(Boolean).join("\n\n");

        const form = new URLSearchParams();
        form.set("action", "elementor_pro_forms_send_form");
        form.set("post_id", "165");
        form.set("form_id", "800601b");
        form.set("queried_id", "165");
        form.set("referer_title", "Google Ads Landing Page | YRD");
        form.set("form_fields[field_1ebcfaa]", "");
        form.set("form_fields[name]", name);
        form.set("form_fields[Phone]", phone);
        form.set("form_fields[email]", email);
        form.set("form_fields[services]", service);
        form.set("form_fields[Type]", "Corporate");
        form.set("form_fields[Area]", area);
        form.set("form_fields[Address]", address);
        form.set("form_fields[Requirements]", requirements);

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 12000);
        try {
          const upstream = await fetch("https://yr-d.com/wp-admin/admin-ajax.php", {
            method: "POST",
            headers: {
              "content-type": "application/x-www-form-urlencoded;charset=UTF-8",
              "user-agent": "YRD Landing Lead Proxy/1.0",
              referer: "https://yr-d.com/free-quote/",
            },
            body: form.toString(),
            signal: controller.signal,
          });
          const result = await upstream.json().catch(() => null) as { success?: boolean; data?: { message?: string } } | null;
          if (!upstream.ok || !result?.success) {
            console.error("YRD lead upstream rejected", upstream.status, result);
            return jsonResponse({ ok: false, message: "We could not send your request. Please use WhatsApp or try again." }, 502);
          }
          return jsonResponse({ ok: true });
        } catch (error) {
          console.error("YRD lead proxy error", error);
          return jsonResponse({ ok: false, message: "We could not send your request. Please use WhatsApp or try again." }, 502);
        } finally {
          clearTimeout(timer);
        }
      },
    },
  },
});
