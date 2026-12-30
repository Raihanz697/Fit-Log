// "use client";

// import { FitlogContext } from "@/context/FitlogContext";
// import { IFitlog } from "@/types/work.typs";
// import React, { useContext } from "react";
// import toast from "react-hot-toast";

// const SavelaterButton = ({ fitlog }: { fitlog: IFitlog }) => {
//   const { savedWorkouts, setSavedWorkouts } = useContext(FitlogContext);

//   const handleSaveLater = () => {
//     const alreadySaved = savedWorkouts.some((item) => item.id === fitlog.id);

//     if (alreadySaved) {
//       toast.error("Already saved!");
//       return;
//     }

//     setSavedWorkouts((prev) => [...prev, fitlog]);
//     toast.success("Saved for later!");
//   };

//   return (
//     <button
//       onClick={handleSaveLater}
//       className="rounded-lg border border-[#3a3f49] bg-transparent px-5 py-3 text-sm text-gray-200 hover:bg-[#181b22]"
//     >
//       Save for later
//     </button>
//   );
// };

// export default SavelaterButton;

"use client";

import { FitlogContext } from "@/context/FitlogContext";
import { IFitlog } from "@/types/work.typs";
import { Bookmark } from "lucide-react";
import React, { useContext } from "react";
import toast from "react-hot-toast";

const SavelaterButton = ({ fitlog }: { fitlog: IFitlog }) => {
  const { savedWorkouts, setSavedWorkouts } = useContext(FitlogContext);

  const handleSaveLater = () => {
    const alreadySaved = savedWorkouts.some((item) => item.id === fitlog.id);

    if (alreadySaved) {
      toast.error("Already saved!");
      return;
    }

    setSavedWorkouts((prev) => [...prev, fitlog]);
    toast.success("Saved for later!");
  };

  return (
    <button
      onClick={handleSaveLater}
      className="inline-flex items-center gap-2 rounded-lg border border-[#3a3f49] bg-transparent px-5 py-3 text-sm text-gray-200 transition hover:bg-[#181b22]"
    >
      <Bookmark size={16} />
      Save for later
    </button>
  );
};

export default SavelaterButton;