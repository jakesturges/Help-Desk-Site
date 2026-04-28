import TicketForm from "@/app/(components)/TicketForm";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { options } from "@/app/api/auth/[...nextauth]/options";
import Ticket from "@/app/(models)/Ticket";

const TicketPage = async ({ params }) => {
  const { id } = await params;

  const EDITMODE = id === "new" ? false : true;
  let updateTicketData = {};

  if (EDITMODE) {
    const session = await getServerSession(options);
    if (!session) redirect(`/api/auth/signin?callbackUrl=/TicketPage/${id}`);
    if (session.user?.role !== "Admin") redirect("/Denied");

    updateTicketData = await Ticket.findById(id).lean();
    if (!updateTicketData) redirect("/");
    updateTicketData = { ...updateTicketData, _id: String(updateTicketData._id) };
  } else {
    updateTicketData = {
      _id: "new",
    };
  }
  return <TicketForm ticket={updateTicketData} />;
};

export default TicketPage;
