import { clsx, type ClassValue } from "clsx"; //conditinally combine css class name ( utility  library )
import { twMerge } from "tailwind-merge"; //resolve tailwind class conflict /

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
/* → If isActive is true, result =
"btn btn-primary mt-2 text-sm"

→ If isActive is false, result =
"btn mt-2 text-sm"

So it basically builds your className string cleanly without writing ternaries everywhere. */
