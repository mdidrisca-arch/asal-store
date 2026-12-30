import { Suspense } from "react";
import TrackClient from "@/components/TrackClient";

export const metadata = { title: "Track your order" };

export default function Track() {
  return <Suspense><TrackClient /></Suspense>;
}
