import { NextResponse } from "next/server";

const PHONE_REGEX = /^[0-9+\-\s()]{8,20}$/;

function sanitize(value) {
  return String(value || "").trim();
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = sanitize(body.name);
    const phone = sanitize(body.phone);
    const businessType = sanitize(body.businessType);
    const source = sanitize(body.source) || "Website";

    if (!name || !phone || !businessType) {
      return NextResponse.json(
        { message: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(phone)) {
      return NextResponse.json(
        { message: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    const lead = {
      name,
      phone,
      businessType,
      source,
      createdAt: new Date().toISOString()
    };

    // Replace this block with CRM or WhatsApp Business API integration.
    if (process.env.WHATSAPP_API_ENDPOINT && process.env.WHATSAPP_API_TOKEN) {
      await fetch(process.env.WHATSAPP_API_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(lead),
        cache: "no-store"
      });
    }

    console.info("New lead received:", lead);

    return NextResponse.json({
      success: true,
      message: "Lead captured successfully."
    });
  } catch (error) {
    console.error("Lead capture error:", error);
    return NextResponse.json(
      { message: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
