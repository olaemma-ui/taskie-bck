import { Table} from "lucide-react"
import { TableHeader, TableRow, TableHead, TableBody, TableCell } from "./ui/table"
import { Badge } from "./badge"


interface Application {
  id: string
  dateApplied: string
  jobTitle: string
  status: "Under Review" | "Accepted" | "Rejected"
}

interface ApplicationsTableProps {
  applications: Application[]
}

export function ApplicationsTable({ applications }: ApplicationsTableProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-gray-200">
            <TableHead className="font-semibold text-gray-900 py-4">ID</TableHead>
            <TableHead className="font-semibold text-gray-900 py-4">Date Applied</TableHead>
            <TableHead className="font-semibold text-gray-900 py-4">Job Title</TableHead>
            <TableHead className="font-semibold text-gray-900 py-4">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((application) => (
            <TableRow key={application.id} className="border-b border-gray-100 last:border-0">
              <TableCell className="py-4 font-medium text-gray-900">{application.id}</TableCell>
              <TableCell className="py-4 text-gray-600">{application.dateApplied}</TableCell>
              <TableCell className="py-4 text-gray-900">{application.jobTitle}</TableCell>
              <TableCell className="py-4">
                <Badge variant="outline" className="bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-50">
                  {application.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
