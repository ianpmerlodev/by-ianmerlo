'use client';

import { createContext, useContext, useState } from 'react';
import { SERVICES, type Service } from '@/lib/config';

type Ctx = { service: Service; setService: (s: Service) => void };

const ServiceCtx = createContext<Ctx | null>(null);

export function ServiceProvider({ children }: { children: React.ReactNode }) {
  const [service, setService] = useState<Service>(SERVICES[0]);
  return <ServiceCtx.Provider value={{ service, setService }}>{children}</ServiceCtx.Provider>;
}

export function useService() {
  const ctx = useContext(ServiceCtx);
  if (!ctx) throw new Error('useService debe usarse dentro de <ServiceProvider>');
  return ctx;
}

/** Link a #contacto que deja preseleccionado el servicio en el formulario. */
export function ServiceLink({
  service,
  className,
  children,
}: {
  service: Service;
  className?: string;
  children: React.ReactNode;
}) {
  const { setService } = useService();
  return (
    <a href="#contacto" className={className} onClick={() => setService(service)}>
      {children}
    </a>
  );
}
