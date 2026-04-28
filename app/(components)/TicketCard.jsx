import { DeleteBlock } from "./DeleteBlock";
import PriorityDisplay from "./PriorityDisplay";
import ProgressDisplay from "./ProgressDisplay";
import { StatusDisplay } from "./StatusDisplay";
import Link from "next/link";

export const TicketCard = ({ ticket, isAdmin = false }) => {
  const formatTimestamp = (timestamp) => {
    const options = {
      year: "2-digit",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    };

    const date = new Date(timestamp);
    const formattedDate = date.toLocaleString("en-US", options);

    return formattedDate;
  };

  return (
    <div className="flex flex-col bg-card/70 hover:bg-card-hover rounded-xl shadow-lg p-4 m-2 border border-white/10 backdrop-blur-md">
      <div className="flex mb-3">
        <PriorityDisplay priority={ticket.priority} />
        <div className="ml-auto">
          {isAdmin ? <DeleteBlock id={String(ticket._id)} /> : null}
        </div>
      </div>
      {/* Admin-only: clicking opens edit page */}
      {isAdmin ? (
        <Link
          href={`/TicketPage/${String(ticket._id)}`}
          style={{ display: "contents" }}
        >
          <h4>{ticket.title}</h4>
          <hr className="h-px border-0 bg-white/10 mb-2" />
          <p className="whitespace-pre-wrap">{ticket.description}</p>
          <div className="grow"></div>
          <div className="flex mt-2">
            <div className="flex flex-col">
              <p className="text-xs my-1">{formatTimestamp(ticket.createdAt)}</p>
              <ProgressDisplay progress={ticket.progress} />
            </div>
            <div className="ml-auto flex items-end">
              <StatusDisplay status={ticket.status} />
            </div>
          </div>
        </Link>
      ) : (
        <>
          <h4>{ticket.title}</h4>
          <hr className="h-px border-0 bg-white/10 mb-2" />
          <p className="whitespace-pre-wrap">{ticket.description}</p>
          <div className="grow"></div>
          <div className="flex mt-2">
            <div className="flex flex-col">
              <p className="text-xs my-1">{formatTimestamp(ticket.createdAt)}</p>
              <ProgressDisplay progress={ticket.progress} />
            </div>
            <div className="ml-auto flex items-end">
              <StatusDisplay status={ticket.status} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TicketCard;
