import React from "react";

export const StatusDisplay = ({ status }) => {
  const getColor = (status) => {
    let color = "bg-gray-200 text-gray-700";
    switch (status.toLowerCase()) {
      case "not started":
        color = "bg-red-200 text-red-700";
        break;
      case "in progress":
        color = "bg-yellow-200 text-yellow-700";
        break;
      case "done":
        color = "bg-green-200 text-green-700";
        break;
      default:
        color = "bg-gray-200 text-gray-700";
    }
    return color;
  };

  return (
    <span
      className={`inline-block rounded-full px-2 py-1 text-xs font-semibold text-gray-700 ${getColor(status)}`}
    >
      {status}
    </span>
  );
};
