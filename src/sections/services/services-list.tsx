"use client";

import { services } from "@/data/services";
import { ServicePanel } from "./service-panel";

export function ServicesList() {
  return (
    <div className="relative">
      {services.map((service, i) => (
        <ServicePanel key={service.id} service={service} index={i} />
      ))}
    </div>
  );
}
