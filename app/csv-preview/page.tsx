"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { parseExcelFile, formatItemsWithQuantities, type ParsedData } from "@/lib/excel-parser"
import { useReport } from "@/lib/report-context"
import { useRouter } from "next/navigation"

export default function CSVPreviewPage() {
  const [file, setFile] = useState<File | null>(null)
  const [parsedData, setParsedData] = useState<ParsedData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { setReportData, projectInfo, setProjectInfo } = useReport()
  const router = useRouter()

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (!selectedFile) return

    setFile(selectedFile)
    setLoading(true)
    setError(null)

    try {
      const data = await parseExcelFile(selectedFile)
      setParsedData(data)
    } catch (err) {
      setError("Failed to parse file. Please ensure it's a valid Excel file.")
      console.error("Parse error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateReport = () => {
    if (parsedData) {
      setReportData(parsedData)
      router.push("/report")
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload Installation Data</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="file-upload">Select Excel File</Label>
            <Input id="file-upload" type="file" accept=".xlsx,.xls" onChange={handleFileUpload} className="mt-1" />
          </div>

          {loading && (
            <div className="text-center py-4">
              <p>Processing file...</p>
            </div>
          )}

          {error && <div className="text-red-600 p-3 bg-red-50 rounded">{error}</div>}
        </CardContent>
      </Card>

      {parsedData && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Project Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="project-name">Project Name</Label>
                <Input
                  id="project-name"
                  value={projectInfo.projectName}
                  onChange={(e) => setProjectInfo({ ...projectInfo, projectName: e.target.value })}
                  placeholder="Enter project name"
                />
              </div>
              <div>
                <Label htmlFor="client-name">Client Name</Label>
                <Input
                  id="client-name"
                  value={projectInfo.clientName}
                  onChange={(e) => setProjectInfo({ ...projectInfo, clientName: e.target.value })}
                  placeholder="Enter client name"
                />
              </div>
              <div>
                <Label htmlFor="inspector">Inspector</Label>
                <Input
                  id="inspector"
                  value={projectInfo.inspector}
                  onChange={(e) => setProjectInfo({ ...projectInfo, inspector: e.target.value })}
                  placeholder="Enter inspector name"
                />
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={projectInfo.location}
                  onChange={(e) => setProjectInfo({ ...projectInfo, location: e.target.value })}
                  placeholder="Enter location"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Installation Summary
                <div className="flex gap-2">
                  <Badge variant="secondary">{parsedData.summary.totalUnits} Units</Badge>
                  <Badge variant="secondary">{parsedData.summary.totalInstallations} Total Items</Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {Object.entries(parsedData.summary.itemCounts).map(([item, count]) => (
                  <div key={item} className="text-center p-3 bg-gray-50 rounded">
                    <div className="font-semibold text-lg">{count}</div>
                    <div className="text-sm text-gray-600">{item}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Installation Details by Unit</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Unit</TableHead>
                    <TableHead>Installed Items</TableHead>
                    <TableHead className="text-right">Total Items</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {parsedData.installations.map((installation) => (
                    <TableRow key={installation.unit}>
                      <TableCell className="font-medium">Unit {installation.unit}</TableCell>
                      <TableCell>{formatItemsWithQuantities(installation.items)}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline">{installation.totalItems}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button onClick={handleGenerateReport} size="lg">
              Generate Report
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
