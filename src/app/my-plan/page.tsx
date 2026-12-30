"use client";

import { FitlogContext } from "@/context/FitlogContext";
import type { IFitlog } from "@/types/work.typs";
import { useContext, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Clock3,
  Flame,
  Star,
  Check,
  X,
  Dumbbell,
  ChevronDown,
  ArrowUpDown,
} from "lucide-react";
import toast from "react-hot-toast";

type Tab = "today" | "saved";
type SortKey = "duration" | "caloriesBurned" | "rating";

const MyPlanPage = () => {
  const {
    todayWorkouts,
    setTodayWorkouts,
    savedWorkouts,
    setSavedWorkouts,
  } = useContext(FitlogContext);

  const [activeTab, setActiveTab] = useState<Tab>("today");
  const [sortBy, setSortBy] = useState<SortKey>("duration");
  const [completedIds, setCompletedIds] = useState<IFitlog["id"][]>([]);

  const isTodayTab = activeTab === "today";
  const currentWorkouts = isTodayTab ? todayWorkouts : savedWorkouts;

  const workouts = [...currentWorkouts].sort(
    (a, b) => Number(a[sortBy] || 0) - Number(b[sortBy] || 0)
  );

  const totalMinutes = todayWorkouts.reduce(
    (sum, item) => sum + Number(item.duration || 0),
    0
  );

  const totalCalories = todayWorkouts.reduce(
    (sum, item) => sum + Number(item.caloriesBurned || 0),
    0
  );

  const removeWorkout = (id: IFitlog["id"]) => {
    if (isTodayTab) {
      setTodayWorkouts((prev) => prev.filter((item) => item.id !== id));
      setCompletedIds((prev) => prev.filter((item) => item !== id));
      toast.success("Workout removed from today's plan.");
    } else {
      setSavedWorkouts((prev) => prev.filter((item) => item.id !== id));
      toast.success("Workout removed from Saved.");
    }
  };

  const markAsDone = (id: IFitlog["id"]) => {
    if (completedIds.includes(id)) return;

    setCompletedIds((prev) => [...prev, id]);
    toast.success("Workout completed! Great work.");
  };

  const addToPlan = (workout: IFitlog) => {
    if (todayWorkouts.some((item) => item.id === workout.id)) {
      toast.error("Workout already exists in your plan.");
      return;
    }

    if (todayWorkouts.length >= 5) {
      toast.error("Today's plan is full (5/5).");
      return;
    }

    setTodayWorkouts((prev) => {
      if (
        prev.length >= 5 ||
        prev.some((item) => item.id === workout.id)
      ) {
        return prev;
      }

      return [...prev, workout];
    });

    toast.success("Added to today's plan!");
  };

  return (
    <section className="container mx-auto">
      <main className="min-h-screen w-full bg-[#0b0c0f] text-white">
        <div className="mx-auto w-full max-w-5xl flex-1 px-5 pb-10 pt-8 sm:px-8">
          {/* Heading */}
          <header className="mb-8">
            <p className="mb-2 text-xs font-medium tracking-wide text-[#777c88]">
              My Plan: {isTodayTab ? "Today's Plan" : "Saved"}
            </p>

            <h1 className="font-[var(--font-geist-sans)] text-3xl font-black tracking-tight sm:text-4xl">
              MY PLAN
            </h1>

            <p className="mt-2 text-sm text-[#858995] sm:text-base">
              Cap of five lifts for today. Finish them, then load more.
            </p>
          </header>

          {/* Metrics */}
          <section className="mb-8 grid grid-cols-3 rounded-xl border border-[#242731] bg-[#14161d] px-4 py-6 sm:px-6">
            <Metric label="Exercises" value={todayWorkouts.length} />

            <Metric label="Minutes" value={totalMinutes} />

            <Metric label="Calories" value={totalCalories} />
          </section>

          {/* Tabs + Sort */}
          <section className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-xl border border-[#242731] bg-[#14161d] p-1">
              <button
                onClick={() => setActiveTab("today")}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  isTodayTab
                    ? "bg-[#252832] text-white"
                    : "text-[#858995] hover:text-white"
                }`}
              >
                Today&apos;s Plan
                <span className="ml-2 text-[#ccff00]">
                  {todayWorkouts.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab("saved")}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  !isTodayTab
                    ? "bg-[#252832] text-white"
                    : "text-[#858995] hover:text-white"
                }`}
              >
                Saved
                <span className="ml-2 text-[#858995]">
                  {savedWorkouts.length}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <ArrowUpDown size={15} className="text-[#858995]" />
              <label
                htmlFor="sort-workouts"
                className="text-sm text-[#858995]"
              >
                Sort By
              </label>

              <div className="relative">
                <select
                  id="sort-workouts"
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(event.target.value as SortKey)
                  }
                  className="appearance-none rounded-lg border border-[#292c35] bg-[#14161d] py-2 pl-3.5 pr-9 text-sm text-white outline-none focus:border-[#ccff00]"
                >
                  <option value="duration">Duration</option>
                  <option value="caloriesBurned">Calories</option>
                  <option value="rating">Rating</option>
                </select>

                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#858995]"
                />
              </div>
            </div>
          </section>

          {/* Workout list */}
          {workouts.length === 0 ? (
            <section className="flex min-h-[290px] flex-col items-center justify-center rounded-xl border border-[#242731] bg-[#14161d] px-5 text-center">
              <Dumbbell size={36} className="mb-4 text-[#ccff00]" />

              <h2 className="text-xl font-black tracking-wide sm:text-2xl">
                NOTHING HERE YET
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-[#858995]">
                {isTodayTab
                  ? "Browse the library and add a lift to get today moving."
                  : "Save a workout for later and it will appear here."}
              </p>

              <Link
                href="/"
                className="mt-6 rounded-lg bg-[#ccff00] px-5 py-2.5 text-sm font-bold text-black transition hover:bg-[#dcff55]"
              >
                Go to workouts
              </Link>
            </section>
          ) : (
            <section className="space-y-4">
              {workouts.map((workout) => {
                const isDone =
                  isTodayTab && completedIds.includes(workout.id);

                return (
                  <article
                    key={workout.id}
                    className={`flex flex-col gap-4 rounded-xl border bg-[#14161d] p-4 transition sm:flex-row sm:items-center ${
                      isDone
                        ? "border-[#ccff00]/30"
                        : "border-[#242731] hover:border-[#343945]"
                    }`}
                  >
                    {/* Image */}
                    <Link
                      href={`/workouts/${workout.id}`}
                      className="relative h-32 w-full shrink-0 overflow-hidden rounded-lg bg-[#20232b] sm:h-[76px] sm:w-[120px]"
                    >
                      <Image
                        src={workout.image}
                        alt={workout.name}
                        width={300}
                        height={180}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    {/* Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/workouts/${workout.id}`}
                          className="text-base font-black uppercase tracking-wide hover:text-[#ccff00] sm:text-lg"
                        >
                          {workout.name}
                        </Link>

                        {isDone && (
                          <span className="rounded-full bg-[#ccff00]/10 px-2.5 py-0.5 text-xs font-bold text-[#ccff00]">
                            DONE
                          </span>
                        )}
                      </div>

                      <p className="mt-1 truncate text-sm text-[#858995]">
                        {workout.equipment}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-[#a3a6af] sm:text-sm">
                        <span className="flex items-center gap-1.5">
                          <Clock3 size={14} className="text-[#ccff00]" />
                          {workout.duration} min
                        </span>

                        <span className="flex items-center gap-1.5">
                          <Flame size={14} className="text-[#ccff00]" />
                          {workout.caloriesBurned} kcal
                        </span>

                        <span className="flex items-center gap-1.5">
                          <Star size={14} className="text-[#ccff00]" />
                          {workout.rating}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex shrink-0 items-center gap-2.5 sm:justify-end">
                      <Link
                        href={`/workouts/${workout.id}`}
                        className="rounded-full border border-[#353945] px-4 py-2 text-xs text-white transition hover:border-[#ccff00] sm:text-sm"
                      >
                        View Details
                      </Link>

                      {isTodayTab ? (
                        <button
                          onClick={() => markAsDone(workout.id)}
                          disabled={Boolean(isDone)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#ccff00] px-4 py-2 text-xs font-bold text-black transition hover:bg-[#ddff55] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
                        >
                          <Check size={14} />
                          {isDone ? "Done" : "Mark as Done"}
                        </button>
                      ) : (
                        <button
                          onClick={() => addToPlan(workout)}
                          disabled={
                            todayWorkouts.length >= 5 ||
                            todayWorkouts.some(
                              (item) => item.id === workout.id
                            )
                          }
                          className="rounded-full bg-[#ccff00] px-4 py-2 text-xs font-bold text-black transition hover:bg-[#ddff55] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                        >
                          Add to Plan
                        </button>
                      )}

                      <button
                        onClick={() => removeWorkout(workout.id)}
                        aria-label={`Remove ${workout.name}`}
                        title="Remove workout"
                        className="rounded-full p-2 text-[#777c88] transition hover:bg-red-400/10 hover:text-red-400"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>
          )}
        </div>
      </main>
    </section>
  );
};

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="min-w-0 px-1 sm:px-5">
      <p className="mb-1.5 text-xs text-[#858995] sm:text-sm">{label}</p>
      <p className="text-3xl font-black leading-none tracking-tight text-white sm:text-4xl">
        {value}
      </p>
    </div>
  );
}

export default MyPlanPage;