import { NextResponse } from "next/server"
// import { NextRequest } from "next/server"

export default function middleware() {
return NextResponse.next()
}

