import React from "react";
import WorkoutCard from "../WorkoutCard";
import { IFitlog } from "@/types/work.typs";

const getFitlogs = async () => {
  const response = await fetch("https://api.abcz.workers.dev/api/fitlog", {
    cache: "no-store",
  });
  const data = await response.json();
  return data;
};

const Fitlog = async () => {
  const fitlogsData = await getFitlogs();

  return (
    <section
      id="library"
      className="container mx-auto my-[70px] scroll-mt-24 px-4"
    >
      <div className="mb-8 text-left">
        <h2 className="text-3xl font-bold">THE LIBRARY</h2>
        <p className="mt-3 max-w-2xl text-sm text-gray-400">
          Twelve lifts covering every major muscle group.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {fitlogsData.map((fitlog: IFitlog, ind: number) => (
          <WorkoutCard key={ind} fitlog={fitlog} />
        ))}
      </div>
    </section>
  );
};

export default Fitlog;