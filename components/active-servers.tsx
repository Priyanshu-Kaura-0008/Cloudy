import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

const servers = [
  {
    country: "Australia",
    flag: "🇦🇺",
    domain: "http://example.com",
    storage: "6TB",
    status: "Down",
    pageLoad: "3.25ms",
  },
  {
    country: "Malaysia",
    flag: "🇲🇾",
    domain: "http://example.com",
    storage: "8TB",
    status: "Active",
    pageLoad: "2.15ms",
  },
  {
    country: "Thailand",
    flag: "🇹🇭",
    domain: "http://example.com",
    storage: "12GB",
    status: "Active",
    pageLoad: "1.83ms",
  },
  {
    country: "Japan",
    flag: "🇯🇵",
    domain: "http://example.com",
    storage: "11TB",
    status: "Active",
    pageLoad: "4.10ms",
  },
  {
    country: "Singapore",
    flag: "🇸🇬",
    domain: "http://example.com",
    storage: "4TB",
    status: "Active",
    pageLoad: "2.89ms",
  },
];

export function ActiveServers() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-normal">Active Server</CardTitle>
        <Button variant="ghost" size="icon">
          ⋮
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Country Location</TableHead>
              <TableHead>Domain Name</TableHead>
              <TableHead>Storage</TableHead>
              <TableHead>Server Status</TableHead>
              <TableHead>Page Load</TableHead>
              <TableHead>Document Report</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {servers.map((server) => (
              <TableRow key={server.country}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{server.flag}</span>
                    {server.country}
                  </div>
                </TableCell>
                <TableCell>{server.domain}</TableCell>
                <TableCell>{server.storage}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      server.status === "Active" ? "default" : "destructive"
                    }
                  >
                    {server.status}
                  </Badge>
                </TableCell>
                <TableCell>{server.pageLoad}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    <FileText className="size-4 mr-2" />
                    serverlog.json
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
