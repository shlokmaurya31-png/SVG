"use client";

import { useState } from "react";
import { Openings } from "./openings";
import { ApplicationForm } from "./application-form";
import { scrollToHash } from "@/components/providers/smooth-scroll-provider";

export function CareersClient() {
  const [role, setRole] = useState("");

  const handleApply = (title: string) => {
    setRole(title);
    requestAnimationFrame(() => scrollToHash("#apply"));
  };

  return (
    <>
      <Openings onApply={handleApply} />
      <ApplicationForm key={role} id="apply" role={role} />
    </>
  );
}
