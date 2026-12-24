"use client";

import { useEffect } from "react";
import { useStore } from "./StoreProvider";

export default function ClearCart() {
  const { ready, clear } = useStore();
  useEffect(() => {
    if (ready) clear();
  }, [ready, clear]);
  return null;
}
