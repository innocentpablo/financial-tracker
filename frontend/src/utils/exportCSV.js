export const exportToCSV = (data, filename) => {
  if (!data || !data.length) {
    alert('No data to export')
    return
  }
  
  // Get headers
  const headers = Object.keys(data[0])
  
  // Escape CSV values
  const escapeCsvValue = (value) => {
    if (value === null || value === undefined) return '""'
    const stringValue = String(value)
    if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
      return `"${stringValue.replace(/"/g, '""')}"` // Escape quotes by doubling them
    }
    return stringValue
  }
  
  // Create CSV content
  const headerRow = headers.map(escapeCsvValue).join(',')
  const rows = data.map(row =>
    headers.map(header => escapeCsvValue(row[header])).join(',')
  )
  const csv = [headerRow, ...rows].join('\n')
  
  // Create and trigger download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`)
  link.style.visibility = 'hidden'
  
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}