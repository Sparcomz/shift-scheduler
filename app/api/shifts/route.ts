import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const shifts = await prisma.shift.findMany({
    include: {
      assignments: {
        include: {
          user: true,
        },
      },
    },
  });

  return NextResponse.json(shifts);
}

export async function POST(req: Request) {
  const body = await req.json();

  const shift = await prisma.shift.create({
    data: {
      title: body.title,
      startTime: new Date(body.startTime),
      endTime: new Date(body.endTime),
    },
  });

  return NextResponse.json(shift);
}