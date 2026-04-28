import React from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { options } from "../api/auth/[...nextauth]/options";
import UserFrom from "../(components)/UserForm";

const CreateUser = async () => {
  const session = await getServerSession(options);

  if (!session) {
    redirect("/api/auth/signin?callbackUrl=/CreateUser");
  }

  if (session?.user?.role !== "Admin") {
    redirect("/Denied");
  }

  return (
    <div>
      <UserFrom />
    </div>
  );
};

export default CreateUser;
