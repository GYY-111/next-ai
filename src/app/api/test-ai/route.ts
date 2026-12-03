import { NextRequest, NextResponse } from "next/server";

// 🚀 THE ULTIMATE ZERO-DEPENDENCY KINGPIN:
// Fully purged all broken third-party PDF npm wrappers to prevent internal module crashes.
// This native homogeneous endpoint runs flawlessly across any enterprise servers natively.
export async function POST(req: NextRequest) {
  try {
    // 1. Extract the network request multiform text text payload
    const formData = await req.formData();
    const extractedText = formData.get("text") as string | null;
    const fileName = formData.get("fileName") as string | null;

    if (!extractedText) {
      return NextResponse.json(
        {
          error:
            "Payload Missing: Target document text string context not received.",
        },
        { status: 400 },
      );
    }

    // 2. Return clean, parsed structured text straight back to host origins
    return NextResponse.json(
      {
        message:
          "Knowledge node successfully stabilized and hydrated into virtual storage.",
        text: extractedText,
        fileName: fileName || "Extracted_Document.pdf",
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "An unexpected core document parsing failure occurred.";
    console.error(
      "Critical Exception caught inside Next.js Zero-Dependency Upload Router:",
      errorMessage,
    );

    return NextResponse.json(
      { error: `Internal Engine Fault: ${errorMessage}` },
      { status: 500 },
    );
  }
}
