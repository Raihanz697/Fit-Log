import React, { Suspense } from "react";
import Banner from "@/components/shared/homepage/Banner";
import Fitlog from "@/components/shared/homepage/Fitlog";

const page = () => {
  return (
    <div>
      <Banner />
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center gap-3 py-20">
            <span className="loading loading-spinner loading-lg text-[#ccff00]"></span>
            <p className="text-sm text-gray-400">Loading workouts...</p>
          </div>
        }
      >
        <Fitlog />
      </Suspense>
    </div>
  );
};

export default page;