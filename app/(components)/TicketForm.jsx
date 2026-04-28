"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

const TicketForm = ({ ticket }) => {
  const EDITMODE = ticket._id === "new" ? false : true;
  const router = useRouter();
  const handleChange = (e) => {
    const value = e.target.value;
    const name = e.target.name;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (EDITMODE) {
      const res = await fetch(`/api/Tickets/${ticket._id}`, {
        method: "PUT",
        body: JSON.stringify({ formData }),
        "content-type": "application/json",
      });
      if (!res.ok) {
        throw new Error("Failed to Update Ticket.");
      }
    } else {
      const res = await fetch("/api/Tickets", {
        method: "POST",
        body: JSON.stringify({ formData }),
        "content-type": "application/json",
      });
      if (!res.ok) {
        throw new Error("Failed to create Ticket.");
      }
    }
    router.refresh();
    router.push("/");
  };

  const startingTicketData = {
    title: "",
    description: "",
    priority: 1,
    status: "not started",
    category: "Hardware Problem",
    progress: 0,
  };

  if (EDITMODE) {
    startingTicketData.title = ticket.title;
    startingTicketData.description = ticket.description;
    startingTicketData.priority = ticket.priority;
    startingTicketData.status = ticket.status;
    startingTicketData.category = ticket.category;
    startingTicketData.progress = ticket.progress;
  }

  const [formData, setFormData] = useState(startingTicketData);
  return (
    <div className="flex justify-center px-4 py-10">
      <form
        className="flex w-full max-w-md flex-col gap-3 rounded-2xl border border-white/10 bg-card/70 p-5 shadow-xl backdrop-blur-md md:max-w-lg"
        method="post"
        onSubmit={handleSubmit}
      >
        <h3>{EDITMODE ? "Update Ticket" : "Create Ticket"}</h3>

        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          onChange={handleChange}
          required={true}
          value={formData.title}
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          onChange={handleChange}
          required={true}
          value={formData.description}
          rows="5"
        />

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Hardware Problem">Hardware Problem</option>
          <option value="Software Problem">Software Problem</option>
          <option value="Network Problem">Network Problem</option>
          <option value="Other">Other</option>
        </select>

        <label>Priority</label>
        <div>
          <input
            id="priority1"
            type="radio"
            name="priority"
            value="1"
            onChange={handleChange}
            checked={formData.priority == 1}
          />
          <label>1</label>

          <input
            id="priority2"
            type="radio"
            name="priority"
            value="2"
            onChange={handleChange}
            checked={formData.priority == 2}
          />
          <label>2</label>

          <input
            id="priority3"
            type="radio"
            name="priority"
            value="3"
            onChange={handleChange}
            checked={formData.priority == 3}
          />
          <label>3</label>

          <input
            id="priority4"
            type="radio"
            name="priority"
            value="4"
            onChange={handleChange}
            checked={formData.priority == 4}
          />
          <label>4</label>

          <input
            id="priority5"
            type="radio"
            name="priority"
            value="5"
            onChange={handleChange}
            checked={formData.priority == 5}
          />
          <label>5</label>
        </div>
        <label>Progress</label>
        <input
          type="range"
          id="progress"
          name="progress"
          value={formData.progress}
          min="0"
          max="100"
          onChange={handleChange}
        />

        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="not started">Not Started</option>
          <option value="in progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <input
          type="submit"
          className="btn"
          value={EDITMODE ? "Update Ticket" : "Create Ticket"}
        />
      </form>
    </div>
  );
};

export default TicketForm;
