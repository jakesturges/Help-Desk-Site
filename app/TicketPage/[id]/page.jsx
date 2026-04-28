import TicketForm from "@/app/(components)/TicketForm";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { options } from "@/app/api/auth/[...nextauth]/options";

const getTicketByID = async (id) => {
  const res = await fetch(`http://localhost:3000/api/Tickets/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch ticket");
  }

  return res.json();
};

const TicketPage = async ({ params }) => {
  const { id } = await params;

  const EDITMODE = id === "new" ? false : true;
  let updateTicketData = {};

  if (EDITMODE) {
    const session = await getServerSession(options);
    if (!session) redirect(`/api/auth/signin?callbackUrl=/TicketPage/${id}`);
    if (session.user?.role !== "Admin") redirect("/Denied");

    updateTicketData = await getTicketByID(id);
    updateTicketData = updateTicketData.foundTicket;
  } else {
    updateTicketData = {
      _id: "new",
    };
  }
  return <TicketForm ticket={updateTicketData} />;
};

export default TicketPage;
