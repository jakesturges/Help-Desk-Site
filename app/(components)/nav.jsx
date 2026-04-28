import { faHome, faTicket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { options } from "../api/auth/[...nextauth]/options";

const Nav = async () => {
  const session = await getServerSession(options);
  const role = session?.user?.role || "Requester";
  const isAdmin = role === "Admin";

  return (
    <nav className="flex items-center justify-between bg-nav px-4 py-3">
      <div className="flex items-center space-x-4">
        <Link href="/">
          <FontAwesomeIcon icon={faHome} className="icon " />
        </Link>
        <Link href="/TicketPage/new">
          <FontAwesomeIcon icon={faTicket} className="icon " />
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 sm:flex">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide ring-1 ${
              isAdmin
                ? "bg-blue-accent/20 text-default-text ring-blue-accent/40"
                : "bg-card/70 text-default-text ring-white/10"
            }`}
          >
            {isAdmin ? "Admin" : session ? role : "Requester"}
          </span>
          {session?.user?.email ? (
            <span className="max-w-[220px] truncate text-xs text-default-text/80">
              {session.user.email}
            </span>
          ) : null}
        </div>
        {isAdmin ? (
          <Link
            href="/CreateUser"
            className="rounded-md bg-blue-accent px-3 py-2 text-sm font-bold text-ink transition-colors hover:bg-blue-accent-hover hover:no-underline"
          >
            Create User
          </Link>
        ) : null}
        {session ? (
          <Link
            href="/api/auth/signout?callbackUrl=/"
            className="rounded-md bg-card/70 px-3 py-2 text-sm text-default-text ring-1 ring-white/10 transition-colors hover:bg-card-hover hover:no-underline"
          >
            Logout
          </Link>
        ) : (
          <Link
            href="/login"
            className="rounded-md bg-card/70 px-3 py-2 text-sm text-default-text ring-1 ring-white/10 transition-colors hover:bg-card-hover hover:no-underline"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Nav;
