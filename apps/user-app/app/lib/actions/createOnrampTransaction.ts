"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import prisma from "@repo/db/client";


export async function createOnRampTransaction(provider: string, amount:number){
    const session = await getServerSession(authOptions);
    const userId = session.user.id;

    if(!userId){
        return {
            message : "user not Logged In"
        }
    }
    const token = (Math.random() * 1000).toString();

    await prisma.onRampTransaction.create({
        data:{
            provider,
            status: "Processing",
            startTime: new Date(),
            token: token,
            userId: Number(session?.user?.id),
            amount: amount * 100

        }
    })

    return {
        message: "Done"
    }
}