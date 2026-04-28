import Ticket from "@/app/(models)/Ticket";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { options } from "@/app/api/auth/[...nextauth]/options";

export async function GET(req, { params }) {
  try {
    const { id } = await params;

    const foundTicket = await Ticket.findOne({ _id: id });

    return NextResponse.json({ foundTicket }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error", error }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const session = await getServerSession(options);
    if (!session || session.user?.role !== "Admin") {
      return NextResponse.json({ message: "Denied" }, { status: 403 });
    }

    const { id } = await params;
    await Ticket.findByIdAndDelete(id);
    return NextResponse.json(
      { message: "Ticket deleted successfully" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({ message: "Error", error }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const session = await getServerSession(options);
    if (!session || session.user?.role !== "Admin") {
      return NextResponse.json({ message: "Denied" }, { status: 403 });
    }

    const { id } = await params;
    const body = await req.json();
    const ticketData = body.formData;

    const updatedTicketData = await Ticket.findByIdAndUpdate(id, {
      ...ticketData,
    });

    return NextResponse.json({ updatedTicketData }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error", error }, { status: 500 });
  }
}
