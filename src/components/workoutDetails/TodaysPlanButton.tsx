
"use client";

import { FitlogContext } from "@/context/FitlogContext";
import { IFitlog } from "@/types/work.typs";
import { Plus } from "lucide-react";
import React, { useContext } from "react";
import toast from "react-hot-toast";

const TodaysPlanButton = ({ fitlog }: { fitlog: IFitlog }) => {
  const { todayWorkouts, setTodayWorkouts } = useContext(FitlogContext);

  const isAlreadyAdded = todayWorkouts.some((item) => item.id === fitlog.id);
  const isPlanFull = todayWorkouts.length >= 5;

  const handleAddToPlan = () => {
    if (isAlreadyAdded) {
      toast.error("Already in today's plan!");
      return;
    }

    if (isPlanFull) {
      toast.error("Today's plan is full (5/5)!");
      return;
    }

    setTodayWorkouts((prev) => [...prev, fitlog]);
    toast.success("Added to today's plan!");
  };

  return (
    <button
      onClick={handleAddToPlan}
      disabled={isPlanFull || isAlreadyAdded}
      className="inline-flex items-center gap-2 rounded-lg bg-[#ccff00] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#ddff55] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Plus size={16} />
      {isAlreadyAdded
        ? "Added to plan"
        : isPlanFull
        ? "Plan Full (5/5)"
        : "Add to today's plan"}
    </button>
  );
};

export default TodaysPlanButton;
