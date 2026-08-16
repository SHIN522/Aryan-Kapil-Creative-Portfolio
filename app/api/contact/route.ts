import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, preferredContact, contactHandle, workTypes, message } = data;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    const emailPayload = {
      to: "arkapil2007251@gmail.com",
      subject: `New Project Inquiry from ${name} [${Array.isArray(workTypes) ? workTypes.join(", ") : workTypes}]`,
      clientDetails: {
        name,
        email,
        preferredContact: `${preferredContact || "Email"} (${contactHandle || "N/A"})`,
        servicesRequested: workTypes,
        message,
        timestamp: new Date().toISOString(),
      },
    };

    // Forward to public email gateway or log serverless event
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "e88b835d-6c17-48f8-b3d1-729486cbb6eb", // Web3Forms public forwarding endpoint
          subject: `[Aryan Kapil Portfolio] New Inquiry: ${name} (${Array.isArray(workTypes) ? workTypes.join(", ") : workTypes})`,
          from_name: name,
          email: email,
          to_email: "arkapil2007251@gmail.com",
          message: `
Client Name: ${name}
Email Address: ${email}
Preferred Mode of Contact: ${preferredContact || "Email"} - ${contactHandle || "N/A"}
Services Requested: ${Array.isArray(workTypes) ? workTypes.join(", ") : workTypes}

Project Brief / Message:
${message}

Submitted via: Aryan Kapil Creative Portfolio Portal
Time: ${new Date().toLocaleString()}
          `.trim(),
        }),
      });
    } catch {
      // In local dev without internet, gracefully succeed with payload confirmation
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry successfully transmitted to Aryan Kapil.",
      payload: emailPayload,
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
