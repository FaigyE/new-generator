"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useReport } from "@/lib/report-context"
import { formatItemsWithQuantities } from "@/lib/excel-parser"

export default function ReportDetailPage() {
  const { reportData, projectInfo } = useReport()

  if (!reportData) {
    return (
      <div className="p-8 text-center">
        <p>No report data available. Please upload data first.</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 print:p-0 print:space-y-4">
      {/* Header */}
      <div className="text-center border-b pb-4 print:border-black">
        <h1 className="text-2xl font-bold">Water Installation Report</h1>
        <p className="text-gray-600 mt-2">{projectInfo.projectName}</p>
      </div>

      {/* Project Info */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <strong>Client:</strong> {projectInfo.clientName}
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

      {/* Summary */}
      <Card className="print:border print:border-black">
        <CardHeader>
          <CardTitle>Installation Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{reportData.summary.totalUnits}</div>
              <div className="text-sm text-gray-600">Total Units</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{reportData.summary.totalInstallations}</div>
              <div className="text-sm text-gray-600">Total Installations</div>
            </div>
            {Object.entries(reportData.summary.itemCounts)
              .slice(0, 2)
              .map(([item, count]) => (
                <div key={item} className="text-center">
                  <div className="text-2xl font-bold">{count}</div>
                  <div className="text-sm text-gray-600">{item}</div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Installation Table */}
      <Card className="print:border print:border-black">
        <CardHeader>
          <CardTitle>Installation Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="print:border-black">
                <TableHead className="print:border print:border-black">Unit</TableHead>
                <TableHead className="print:border print:border-black">Installed Items</TableHead>
                <TableHead className="text-right print:border print:border-black">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reportData.installations.map((installation) => (
                <TableRow key={installation.unit} className="print:border-black">
                  <TableCell className="font-medium print:border print:border-black">{installation.unit}</TableCell>
                  <TableCell className="print:border print:border-black">
                    {formatItemsWithQuantities(installation.items)}
                  </TableCell>
                  <TableCell className="text-right print:border print:border-black">
                    <Badge variant="outline" className="print:border-black">
                      {installation.totalItems}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Item Breakdown */}
      <Card className="print:border print:border-black">
        <CardHeader>
          <CardTitle>Item Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(reportData.summary.itemCounts).map(([item, count]) => (
              <div
                key={item}
                className="flex justify-between p-3 bg-gray-50 rounded print:bg-white print:border print:border-black"
              >
                <span>{item}:</span>
                <span className="font-semibold">{count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
