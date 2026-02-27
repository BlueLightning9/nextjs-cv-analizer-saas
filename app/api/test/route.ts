import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";

export async function POST() {
    try{
        const user = await prisma.user.create({
            data: {
                name: "Daniel test",
                email: `test_${Date.now()}@example.com`,
                city: "Portoviejo",
                country: "Ecuador",
                pets: [],
                coinflips: [],
            },
        });
        return NextResponse.json(user);
    } catch (error) {
        console.log(error);
        return NextResponse.json({error: "Error creating user"}, {status: 500});
    }
}