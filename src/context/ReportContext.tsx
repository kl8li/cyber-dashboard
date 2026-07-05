"use client";

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";

export interface Attachment {
  id: string;
  type: "image" | "document";
  name: string;
  url: string;
  size: number;
}

export interface Report {
  id: string;
  municipalityId: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  attachments: Attachment[];
}

interface ReportContextValue {
  reports: Report[];
  addReport: (report: Omit<Report, "id" | "createdAt">) => void;
  deleteReport: (id: string) => void;
  updateReport: (id: string, data: Partial<Report>) => void;
  getMunicipalityReports: (municipalityId: string) => Report[];
}

const STORAGE_KEY = "municipality-reports";

function loadReports(): Report[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const ReportContext = createContext<ReportContextValue | null>(null);

export function ReportProvider({ children }: { children: ReactNode }) {
  const [reports, setReports] = useState<Report[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setReports(loadReports());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    }
  }, [reports, loaded]);

  const addReport = useCallback((data: Omit<Report, "id" | "createdAt">) => {
    const report: Report = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setReports((prev) => [report, ...prev]);
  }, []);

  const deleteReport = useCallback((id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const updateReport = useCallback((id: string, data: Partial<Report>) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, ...data } : r)));
  }, []);

  const getMunicipalityReports = useCallback(
    (municipalityId: string) => reports.filter((r) => r.municipalityId === municipalityId),
    [reports]
  );

  return (
    <ReportContext.Provider value={{ reports, addReport, deleteReport, updateReport, getMunicipalityReports }}>
      {children}
    </ReportContext.Provider>
  );
}

export function useReports() {
  const ctx = useContext(ReportContext);
  if (!ctx) throw new Error("useReports must be used within ReportProvider");
  return ctx;
}
