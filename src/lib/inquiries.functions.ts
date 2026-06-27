import { createServerFn } from "@tanstack/react-start";
import { inquirySchema, type InquiryInput } from "./inquiries.schema";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((data: InquiryInput) => inquirySchema.parse(data))
  .handler(async ({ data }) => {
    // Silently swallow honeypot hits — pretend success.
    if (data.company_website) {
      return { ok: true as const, id: null };
    }

    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );

    const { data: row, error } = await supabaseAdmin
      .from("inquiries")
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        service: data.service,
        message: data.location
          ? `[Location: ${data.location}]\n\n${data.message}`
          : data.message,
      })
      .select("id")
      .single();

    if (error) {
      console.error("[submitInquiry]", error);
      throw new Error("Could not submit your brief. Please try again.");
    }

    return { ok: true as const, id: row?.id ?? null };
  });
