import{ connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await connectDB();
        return NextResponse.json({ 
            success: true,
            message: "MONGODB sukses terhubung" 
        });
    }catch (error) {
        console.error("MongoDB error:", error);

        const detail = error instanceof Error ? error.message : "Unknown MongoDB error";

        return NextResponse.json({
            success: false,
            message: "Gagal terhubung ke MongoDB",
            detail,
        },
        {
            status: 500,
        }
    );
    }

}