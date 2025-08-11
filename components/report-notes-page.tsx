"use client"

import { useReport } from "@/lib/report-context"

export default function ReportNotesPage() {
  const { reportData, projectInfo } = useReport()

  if (!reportData) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto p-8 print:p-0">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold border-b pb-2">Installation Notes</h1>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <strong>Project:</strong> {projectInfo.projectName}
          </div>
          <div>
            <strong>Date:</strong> {projectInfo.date}
          </div>
          <div>
            <strong>Inspector:</strong> {projectInfo.inspector}
          </div>
          <div>
            <strong>Location:</strong> {projectInfo.location}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Installation Summary</h2>
          <div className="bg-gray-50 p-4 rounded print:bg-white print:border">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">{reportData.summary.totalUnits}</div>
                <div className="text-sm text-gray-600">Total Units</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{reportData.summary.totalInstallations}</div>
                <div className="text-sm text-gray-600">Total Items</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{Object.keys(reportData.summary.itemCounts).length}</div>
                <div className="text-sm text-gray-600">Item Types</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Notes and Observations</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium">Installation Quality</h3>
              <p className="text-sm text-gray-700 mt-1">
                All installations completed according to manufacturer specifications and local building codes.
              </p>
            </div>

            <div>
              <h3 className="font-medium">Special Considerations</h3>
              <p className="text-sm text-gray-700 mt-1">
                Units with multiple installations (shown with quantities in parentheses) indicate multiple bathrooms or
                fixtures per unit.
              </p>
            </div>

            <div>
              <h3 className="font-medium">Completion Status</h3>
              <p className="text-sm text-gray-700 mt-1">
                All {reportData.summary.totalInstallations} installations have been completed and verified.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t">
          <div className="text-sm text-gray-600">
            Report generated on {new Date().toLocaleDateString()} by {projectInfo.inspector}
          </div>
        </div>
      </div>
    </div>
  )
}
