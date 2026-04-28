import { TicketCard } from "./(components)/TicketCard";
import { getServerSession } from "next-auth";
import { options } from "./api/auth/[...nextauth]/options";
import Ticket from "./(models)/Ticket";

const getTickets = async () => {
  try {
    const tickets = await Ticket.find().lean();
    return { tickets };
  } catch (error) {
    console.error("Error fetching tickets:", error);
    return { tickets: [] };
  }
};

const Dashboard = async () => {
  const session = await getServerSession(options);
  const isAdmin = session?.user?.role === "Admin";
  const { tickets } = await getTickets();

  const uniqueCategories = [
    ...new Set(tickets?.map((ticket) => ticket.category)),
  ];

  return (
    <div className="p-5">
      {tickets &&
        uniqueCategories?.map((uniqueCategory, categoryIndex) => (
          <div key={categoryIndex} className="mb-4">
            <h2>{uniqueCategory}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4">
              {tickets
                .filter((ticket) => ticket.category === uniqueCategory)
                .map((filteredTicket, _index) => (
                  <TicketCard
                    id={_index}
                    key={_index}
                    ticket={filteredTicket}
                    isAdmin={isAdmin}
                  />
                ))}
            </div>
          </div>
        ))}
    </div>
  );
};

export default Dashboard;
