"use client"

import { useReport } from "@/lib/report-context"

export default function ReportLetterPage() {
  const { reportData, projectInfo } = useReport()

  if (!reportData) {
    return null
  }

  const currentDate = new Date().toLocaleDateString()

  return (
    <div className="max-w-4xl mx-auto p-8 print:p-0">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-right text-sm text-gray-600">{currentDate}</div>

        {/* Recipient */}
        <div>
          <div className="font-semibold">{projectInfo.clientName}</div>
          <div>{projectInfo.location}</div>
        </div>

        {/* Subject */}
        <div>
          <strong>Re: Water Installation Report - {projectInfo.projectName}</strong>
        </div>

        {/* Body */}
        <div className="space-y-4 leading-relaxed">
          <p>Dear {projectInfo.clientName},</p>

          <p>
            Please find enclosed the water installation report for the {projectInfo.projectName} project completed on{" "}
            {projectInfo.date}. This report details all installations performed across
            {reportData.summary.totalUnits} units with a total of {reportData.summary.totalInstallations}
            individual installations.
          </p>

          <p>The installation work included the following items:</p>

          <ul className="list-disc list-inside ml-4 space-y-1">
            {Object.entries(reportData.summary.itemCounts).map(([item, count]) => (
              <li key={item}>
                {item}: {count} units installed
              </li>
            ))}
          </ul>

          <p>
            All installations have been completed according to specifications and industry standards. Each unit has been
            inspected and verified for proper installation and functionality.
          </p>

          <p>
            Should you have any questions regarding this report or require additional information, please do not
            hesitate to contact us.
          </p>

          <p>Sincerely,</p>

          <div className="mt-12">
            <div className="border-b border-black w-48 mb-2"></div>
            <div>{projectInfo.inspector}</div>
            <div className="text-sm text-gray-600">Installation Inspector</div>
          </div>
        </div>
      </div>
    </div>
  )
}
