import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const invoiceItems = [
  {
    description: "Basic Hosting Plan",
    quantity: 1,
    unitPrice: 29.99,
    total: 29.99,
  },
  {
    description: "Extra Storage (100GB)",
    quantity: 2,
    unitPrice: 5.0,
    total: 10.0,
  },
  { description: "SSL Certificate", quantity: 1, unitPrice: 15.0, total: 15.0 },
  { description: "24/7 Support", quantity: 1, unitPrice: 50.0, total: 50.0 },
];

export default function InvoicePage() {
  const subtotal = invoiceItems.reduce((acc, item) => acc + item.total, 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar className="hidden lg:block" />
      <div className="flex-1">
        <Header />
        <main className="p-4 md:p-6 space-y-6">
          <h1 className="text-3xl font-bold">Invoice</h1>
          <Card>
            <CardHeader>
              <CardTitle>Invoice #INV-001</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Billed To:</h3>
                    <p>John Doe</p>
                    <p>123 Main St</p>
                    <p>Anytown, ST 12345</p>
                  </div>
                  <div className="text-right">
                    <h3 className="font-semibold">Invoice Date:</h3>
                    <p>May 1, 2023</p>
                    <h3 className="font-semibold mt-2">Due Date:</h3>
                    <p>May 15, 2023</p>
                  </div>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Qty</TableHead>
                      <TableHead className="text-right">Unit Price</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoiceItems.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className="text-right">
                          {item.quantity}
                        </TableCell>
                        <TableCell className="text-right">
                          ${item.unitPrice.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right">
                          ${item.total.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell
                        colSpan={3}
                        className="text-right font-semibold"
                      >
                        Subtotal
                      </TableCell>
                      <TableCell className="text-right">
                        ${subtotal.toFixed(2)}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        colSpan={3}
                        className="text-right font-semibold"
                      >
                        Tax (10%)
                      </TableCell>
                      <TableCell className="text-right">
                        ${tax.toFixed(2)}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        colSpan={3}
                        className="text-right font-semibold"
                      >
                        Total
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        ${total.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                <div className="flex justify-end space-x-4 mt-4">
                  <Button variant="outline">Download PDF</Button>
                  <Button>Pay Now</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
