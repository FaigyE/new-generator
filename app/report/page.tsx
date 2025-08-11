"use client"

import { useReport } from "@/lib/report-context"
import ReportDetailPage from "@/components/report-detail-page"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, PrinterIcon as Print } from "lucide-react"
import Link from "next/link"

export default function ReportPage() {
  const { reportData } = useReport()

  if (!reportData) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">No Report Data</h1>
        <p className="text-gray-600 mb-6">Please upload installation data first.</p>
        <Link href="/csv-preview">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Upload
          </Button>
        </Link>
      </div>
    )
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-gray-50 print:bg-white">
      <div className="container mx-auto p-6 print:p-0">
        <div className="flex justify-between items-center mb-6 print:hidden">
          <Link href="/csv-preview">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Data
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button onClick={handlePrint} variant="outline">
              <Print className="mr-2 h-4 w-4" />
              Print Report
            </Button>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>

        <ReportDetailPage />
      </div>
    </div>
  )
}
