import * as XLSX from "xlsx"

export interface InstallationItem {
  type: string
  quantity: number
}

export interface GroupedInstallation {
  unit: string
  items: InstallationItem[]
  totalItems: number
}

export interface ParsedData {
  installations: GroupedInstallation[]
  summary: {
    totalUnits: number
    totalInstallations: number
    itemCounts: Record<string, number>
  }
}

export function parseExcelFile(file: File): Promise<ParsedData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer)
        const workbook = XLSX.read(data, { type: "array" })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })

        const parsedData = processInstallationData(jsonData)
        resolve(parsedData)
      } catch (error) {
        reject(error)
      }
    }

    reader.onerror = () => reject(new Error("Failed to read file"))
    reader.readAsArrayBuffer(file)
  })
}

function processInstallationData(rawData: any[][]): ParsedData {
  // Skip header row
  const dataRows = rawData.slice(1)

  // Group installations by unit
  const unitGroups: Record<string, Record<string, number>> = {}
  const itemCounts: Record<string, number> = {}

  dataRows.forEach((row) => {
    if (!row || row.length < 2) return

    const unit = String(row[0] || "").trim()
    const itemType = String(row[1] || "").trim()

    if (!unit || !itemType) return

    // Initialize unit if not exists
    if (!unitGroups[unit]) {
      unitGroups[unit] = {}
    }

    // Count items per unit
    if (!unitGroups[unit][itemType]) {
      unitGroups[unit][itemType] = 0
    }
    unitGroups[unit][itemType]++

    // Count total items
    if (!itemCounts[itemType]) {
      itemCounts[itemType] = 0
    }
    itemCounts[itemType]++
  })

  // Convert to grouped installations format
  const installations: GroupedInstallation[] = Object.entries(unitGroups).map(([unit, items]) => {
    const installationItems: InstallationItem[] = Object.entries(items).map(([type, quantity]) => ({
      type,
      quantity,
    }))

    const totalItems = installationItems.reduce((sum, item) => sum + item.quantity, 0)

    return {
      unit,
      items: installationItems,
      totalItems,
    }
  })

  // Sort by unit number/name
  installations.sort((a, b) => {
    const aNum = Number.parseInt(a.unit)
    const bNum = Number.parseInt(b.unit)
    if (!isNaN(aNum) && !isNaN(bNum)) {
      return aNum - bNum
    }
    return a.unit.localeCompare(b.unit)
  })

  const totalInstallations = Object.values(itemCounts).reduce((sum, count) => sum + count, 0)

  return {
    installations,
    summary: {
      totalUnits: installations.length,
      totalInstallations,
      itemCounts,
    },
  }
}

// Helper function to format items with quantities
export function formatItemsWithQuantities(items: InstallationItem[]): string {
  return items
    .map((item) => {
      if (item.quantity > 1) {
        return `${item.type} (${item.quantity})`
      }
      return item.type
    })
    .join(", ")
}
