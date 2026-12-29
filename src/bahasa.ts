import { createContext, useContext } from "react";
import type { Bahasa, Teks } from "./data/portfolio";

export const KonteksBahasa = createContext<Bahasa>("id");
/** Bahasa aktif dan fungsi pemilih teksnya. */
export function useBahasa() {
  const bahasa = useContext(KonteksBahasa);
  return { bahasa, t: (x: Teks) => x[bahasa], lokal: bahasa === "id" ? "id-ID" : "en-US" };
}
