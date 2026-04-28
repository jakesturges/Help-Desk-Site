import { TicketCard } from "./(components)/TicketCard";
import { getServerSession } from "next-auth";
import { options } from "./api/auth/[...nextauth]/options";

const getTickets = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/Tickets", {
      cache: "no-store",
    });
    return res.json();
  } catch (error) {
    console.error("Error fetching tickets:", error);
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
      {" "}
      {}
      {tickets &&
        uniqueCategories?.map((uniqueCategory, categoryIndex) => (
          <div key={categoryIndex} className="mb-4">
            <h2>{uniqueCategory}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4">
              {" "}
              {}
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
  8;
};

export default Dashboard;
