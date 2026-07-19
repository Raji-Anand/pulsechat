import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { streamClient } from "@/lib/stream-server";

export async function GET() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
    return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
        );
    }
    const user = await prisma.user.findUnique({
        where: {
            id: session.user.id,
        },
    });
    if (!user) {
    return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
        );
    }
    const token = streamClient.createToken(user.id);
    return NextResponse.json({
        token,
        user: {
            id: user.id,
            name: user.name,
            image: user.image,
        },
    });
    
}