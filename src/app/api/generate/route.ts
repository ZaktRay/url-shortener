import { NextResponse, NextRequest } from "next/server";
import { encodeBase62 } from "@/app/utils/generateCode";

export async function POST(request: NextRequest) {
  try {
    // const { url }: { url: string } = request.body;
    const code = encodeBase62(124124444453);
    return NextResponse.json({ code }, { status: 200 });
  } catch (error: any) {
    console.log(error);
    return NextResponse.json({ error }, { status: 500 });
  }
}
