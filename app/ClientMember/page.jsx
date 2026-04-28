"use client";

import React from "react";
import { signIn, useSession } from "next-auth/react";

const ClientMember = () => {
  const { data: session, status } = useSession({
    required: true,
    onUnauthenticated() {
      signIn(undefined, { callbackUrl: "/ClientMember" });
    },
  });

  if (status === "loading") {
    return (
      <div className="p-5">
        <p>Loading session…</p>
      </div>
    );
  }

  return (
    <div className="p-5">
      <h1>Member Client</h1>
      <p>{session?.user?.email}</p>
      <p>{session?.user?.role}</p>
    </div>
  );
};

export default ClientMember;
