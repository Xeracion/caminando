import { Hanken_Grotesk, Newsreader } from "next/font/google";

const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-newsreader" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

export const fontVariables = `${newsreader.variable} ${hanken.variable}`;
