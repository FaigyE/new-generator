"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { ParsedData, GroupedInstallation } from "./excel-parser"

interface ReportContextType {
  reportData: ParsedData | null
  setReportData: (data: ParsedData | null) => void
  projectInfo: ProjectInfo
  setProjectInfo: (info: ProjectInfo) => void
  selectedInstallations: GroupedInstallation[]
  setSelectedInstallations: (installations: GroupedInstallation[]) => void
}

interface ProjectInfo {
  projectName: string
  clientName: string
  date: string
  inspector: string
  location: string
}

const defaultProjectInfo: ProjectInfo = {
  projectName: "",
  clientName: "",
  date: new Date().toLocaleDateString(),
  inspector: "",
  location: "",
}

const ReportContext = createContext<ReportContextType | undefined>(undefined)

export function ReportProvider({ children }: { children: ReactNode }) {
  const [reportData, setReportData] = useState<ParsedData | null>(null)
  const [projectInfo, setProjectInfo] = useState<ProjectInfo>(defaultProjectInfo)
  const [selectedInstallations, setSelectedInstallations] = useState<GroupedInstallation[]>([])

  return (
    <ReportContext.Provider
      value={{
        reportData,
        setReportData,
        projectInfo,
        setProjectInfo,
        selectedInstallations,
        setSelectedInstallations,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}

export function useReport() {
  const context = useContext(ReportContext)
  if (context === undefined) {
    throw new Error("useReport must be used within a ReportProvider")
  }
  return context
}
