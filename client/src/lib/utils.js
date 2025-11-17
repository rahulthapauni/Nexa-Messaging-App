import { clsx } from "clsx"; //conditionally combine css class names (utility library)
import { twMerge } from "tailwind-merge"; //resolve tailwind class conflicts

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/* → If isActive is true, result =
"btn btn-primary mt-2 text-sm"

→ If isActive is false, result =
"btn mt-2 text-sm"

So it basically builds your className string cleanly without writing ternaries everywhere. */
