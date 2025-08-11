"use client"

import { useReport } from "@/lib/report-context"

export default function ReportCoverPage() {
  const { reportData, projectInfo } = useReport()

  if (!reportData) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-8 print:p-0">
      <div className="text-center space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-4">Water Installation Report</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="space-y-4 text-lg">
          <div>
            <strong>Project:</strong> {projectInfo.projectName}
          </div>
          <div>
            <strong>Client:</strong> {projectInfo.clientName}
          </div>
          <div>
            <strong>Location:</strong> {projectInfo.location}
          </div>
          <div>
            <strong>Date:</strong> {projectInfo.date}
          </div>
          <div>
            <strong>Inspector:</strong> {projectInfo.inspector}
          </div>
        </div>

        <div className="mt-12 p-6 bg-gray-50 rounded-lg print:bg-white print:border">
          <h2 className="text-xl font-semibold mb-4">Summary</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <strong>Total Units:</strong> {reportData.summary.totalUnits}
            </div>
            <div>
              <strong>Total Installations:</strong> {reportData.summary.totalInstallations}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
