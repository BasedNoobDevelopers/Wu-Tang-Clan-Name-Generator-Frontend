import { NextResponse } from "next/server";

const SPRING_BOOT_BASE_URL =
  process.env.SPRING_BOOT_BASE_URL || "http://localhost:8080";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const firstName = body?.firstName?.trim();
    const lastName = body?.lastName?.trim();
    const gender = body?.gender?.trim();

    if (!firstName || !lastName) {
      return NextResponse.json(
        { message: "First name and last name are required" },
        { status: 400 }
      );
    }

    const springResponse = await fetch(`${SPRING_BOOT_BASE_URL}/v1/generator/random`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName,
        lastName,
        gender
      }),
      cache: "no-store",
    });

    const contentType = springResponse.headers.get("content-type") || "";

    let data: unknown = null;

    if (contentType.includes("application/json")) {
      data = await springResponse.json();
    } else {
      const text = await springResponse.text();
      data = { message: text || "Unexpected response from Spring Boot service" };
    }

    if (!springResponse.ok) {
      const message =
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof (data as { message?: unknown }).message === "string"
          ? (data as { message: string }).message
          : "Spring Boot request failed";

      return NextResponse.json(
        { message },
        { status: springResponse.status }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Proxy error calling Spring Boot service:", error);

    return NextResponse.json(
      { message: "Unable to connect to Spring Boot service" },
      { status: 500 }
    );
  }
}