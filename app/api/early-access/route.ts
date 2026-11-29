import { NextResponse } from "next/server";
import {
  createSupabaseServerClient,
  type EarlyAccessUserInsert,
} from "@/lib/supabase";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_PATTERN = /^[+\d\s\-().]+$/;
const MAX_THOUGHTS_LENGTH = 500;

interface EarlyAccessPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  source?: unknown;
  thoughts?: unknown;
}

export async function POST(request: Request) {
  let payload: EarlyAccessPayload;

  try {
    payload = (await request.json()) as EarlyAccessPayload;
  } catch {
    return NextResponse.json(
      { error: "INVALID REQUEST PAYLOAD." },
      { status: 400 }
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const source = typeof payload.source === "string" ? payload.source.trim() : "";
  const thoughts =
    typeof payload.thoughts === "string"
      ? payload.thoughts.trim().slice(0, MAX_THOUGHTS_LENGTH)
      : "";

  const fieldErrors: { name?: string; email?: string; phone?: string } = {};

  if (!name) {
    fieldErrors.name = "PLEASE ENTER YOUR NAME.";
  }

  if (!email) {
    fieldErrors.email = "PLEASE ENTER YOUR EMAIL ADDRESS.";
  } else if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "ENTER A VALID EMAIL ADDRESS (E.G. YOU@DOMAIN.COM).";
  }

  if (!phone) {
    fieldErrors.phone = "PLEASE ENTER YOUR PHONE NUMBER.";
  } else {
    const digitCount = phone.replace(/\D/g, "").length;
    if (
      !PHONE_CHARS_PATTERN.test(phone) ||
      digitCount < 7 ||
      digitCount > 15
    ) {
      fieldErrors.phone = "ENTER A VALID PHONE NUMBER.";
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "PLEASE CHECK THE HIGHLIGHTED FIELDS.", fieldErrors },
      { status: 400 }
    );
  }

  try {
    const supabase = createSupabaseServerClient();

    const row: EarlyAccessUserInsert = {
      name,
      email_id: email,
      phone_number: phone,
      source,
      user_expectation: thoughts,
    };

    // Omit .select() so INSERT-only RLS policies for anon/publishable keys succeed
    const { error } = await supabase.from("early_access_user").insert(row);

    if (error) {
      console.error("[early-access] Supabase insert error:", error);

      if (error.code === "22003" || error.code === "22P02") {
        return NextResponse.json(
          {
            error:
              "DATABASE COLUMN TYPE MISMATCH: CHANGE phone_number FROM smallint TO text IN SUPABASE.",
          },
          { status: 500 }
        );
      }

      if (error.code === "42501") {
        return NextResponse.json(
          {
            error:
              "DATABASE PERMISSION DENIED: ENABLE AN INSERT RLS POLICY ON early_access_user.",
          },
          { status: 500 }
        );
      }

      if (error.code === "23505") {
        return NextResponse.json(
          {
            error: "THIS ENTRY IS ALREADY REGISTERED FOR EARLY ACCESS.",
          },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { error: "UNABLE TO SAVE YOUR REGISTRATION. PLEASE TRY AGAIN." },
        { status: 500 }
      );
    }

    const signalId = `VGH-${Math.floor(1000 + Math.random() * 9000)}`;

    return NextResponse.json(
      {
        success: true,
        signalId,
        submittedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[early-access] Unexpected server error:", err);
    return NextResponse.json(
      { error: "SERVER CONFIGURATION ERROR. PLEASE TRY AGAIN LATER." },
      { status: 500 }
    );
  }
}
