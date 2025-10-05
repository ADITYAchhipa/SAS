import * as React from "react";
import { cn } from "../../lib/utils";

function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full min-h-16 rounded-md border border-gray-600 bg-[#151517] px-3 py-2 text-white placeholder-gray-400 text-base shadow-none outline-none transition-all duration-200 resize-none",
        "hover:border-emerald-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
