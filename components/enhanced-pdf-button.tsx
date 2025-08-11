"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { useReport } from "@/lib/report-context"

export default function EnhancedPDFButton() {
  const { reportData, projectInfo } = useReport()

  const handleDownloadPDF = () => {
    // For now, just trigger print dialog
    // In the future, this could generate a proper PDF
    window.print()
  }

  if (!reportData) {
    return null
  }

  return (
    <Button onClick={handleDownloadPDF} className="flex items-center gap-2">
      <Download className="h-4 w-4" />
      Download PDF
    </Button>
  )
}
