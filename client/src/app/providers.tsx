"use client";

import React from "react";
import StoreProvider from "@/state/redux";
import { Toaster } from "sonner";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <StoreProvider>{children}</StoreProvider>
      <Toaster richColors position="top-right" />
    </>
  );
};

export default Providers;
