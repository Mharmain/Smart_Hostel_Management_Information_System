import { useAuth } from "@/context/auth-context";
import { useListFees, getListFeesQueryKey } from "@workspace/api-client-react";
import { Receipt } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function StudentFees() {
  const { user } = useAuth();
  const studentDbId = user?.studentId ?? 0;

  const { data: fees, isLoading } = useListFees(
    { studentId: studentDbId },
    { query: { queryKey: getListFeesQueryKey({ studentId: studentDbId }) } }
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid": return <Badge className="bg-green-500/10 text-green-700 hover:bg-green-500/20">Paid</Badge>;
      case "pending": return <Badge variant="outline" className="text-secondary border-secondary">Pending</Badge>;
      case "overdue": return <Badge variant="destructive">Overdue</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const totalDue = (fees ?? []).filter((f) => f.status !== "paid").reduce((s, f) => s + f.amount, 0);
  const totalPaid = (fees ?? []).filter((f) => f.status === "paid").reduce((s, f) => s + f.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Total Paid</p>
            <p className="text-2xl font-bold text-green-600">Rs {totalPaid.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Pending Dues</p>
            <p className="text-2xl font-bold text-destructive">Rs {totalDue.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Total Records</p>
            <p className="text-2xl font-bold">{fees?.length ?? 0}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-muted-foreground" />
            My Fee History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16 w-full" />)}
            </div>
          ) : (fees?.length ?? 0) === 0 ? (
            <p className="text-center text-muted-foreground py-8">No fee records found.</p>
          ) : (
            <div className="space-y-3">
              {fees?.map((fee) => (
                <div key={fee.id} data-testid={`row-fee-${fee.id}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border bg-muted/10 hover:bg-muted/20 transition-colors gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-medium text-sm capitalize">{fee.feeType.replace(/_/g, " ")}</p>
                      {getStatusBadge(fee.status)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {fee.month} &nbsp;·&nbsp; Due: {fee.dueDate}
                      {fee.paidDate && ` · Paid: ${fee.paidDate}`}
                    </p>
                    {fee.description && <p className="text-xs text-muted-foreground/70 mt-0.5">{fee.description}</p>}
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">Rs {fee.amount.toLocaleString()}</p>
                    {fee.status !== "paid" && (
                      <p className="text-xs text-destructive mt-0.5">Contact admin to pay</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
