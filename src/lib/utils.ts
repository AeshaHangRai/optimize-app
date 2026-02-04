
import {clsx,type ClassValue} from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]){
  return twMerge(clsx(inputs))
}
export const initialItems = Array(2_999_999).fill(0).map((_, index) => ({
  id: index,
  selectionItem: index === 2999998,
}));