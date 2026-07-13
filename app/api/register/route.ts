import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 },
      );
    }

    const exsistingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (exsistingUser) {
      return NextResponse.json(
        { message: "User already exist" },
        { status: 409 },
      );
    }

    const hashedPass = await bcrypt.hash(password, 10);
console.log(hashedPass);
console.log(await bcrypt.compare("12345", hashedPass));
    await prisma.user.create({
      data: { email: email, password: hashedPass, name: name },
    });

    return NextResponse.json(
      { message: "User created successfully." },
      { status: 201 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 404 },
    );
  }
}
