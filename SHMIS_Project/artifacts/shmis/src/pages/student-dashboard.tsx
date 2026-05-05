import { useAuth } from "@/context/auth-context";
import { useListAllocations, getListAllocationsQueryKey, useListFees, getListFeesQueryKey, useListComplaints, getListComplaintsQueryKey, useListVisitors, getListVisitorsQueryKey } from "@workspace/api-client-react";
import { BedDouble, Receipt, AlertTriangle, UserRoundCheck, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function StudentDashboard() {
  const { user } = useAuth();
  const studentDbId = user?.studentId ?? 0;

  const { data: allocations, isLoading: loadingAlloc } = useListAllocations(
    { studentId: studentDbId, active: true },
    { query: { queryKey: getListAllocationsQueryKey({ studentId: studentDbId, active: true }) } }
  );
  const { data: fees, isLoading: loadingFees } = useListFees(
    { studentId: studentDbId },
    { query: { queryKey: getListFeesQueryKey({ studentId: studentDbId }) } }
  );
  const { data: complaints, isLoading: loadingComplaints } = useListComplaints(
    { studentId: studentDbId },
    { query: { queryKey: getListComplaintsQueryKey({ studentId: studentDbId }) } }
  );
  const { data: visitors, isLoading: loadingVisitors } = useListVisitors(
    { studentId: studentDbId },
    { query: { queryKey: getListVisitorsQueryKey({ studentId: studentDbId }) } }
  );

  const activeAllocation = allocations?.[0];
  const pendingFees = fees?.filter((f) => f.status !== "paid") ?? [];
  const totalDue = pendingFees.reduce((sum, f) => sum + f.amount, 0);
  const openComplaints = complaints?.filter((c) => c.status === "open" || c.status === "in_progress") ?? [];
  const todayVisitors = visitors?.filter((v) => v.checkInTime.startsWith(new Date().toISOString().split("T")[0])) ?? [];

  const isLoading = loadingAlloc || loadingFees || loadingComplaints || loadingVisitors;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}><CardContent className="pt-6"><Skeleton className="h-8 w-full mb-2" /><Skeleton className="h-4 w-2/3" /></CardContent></Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6 pb-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Welcome back, {user?.student?.name?.split(" ")[0]}</h2>
            <p className="text-muted-foreground text-sm mt-0.5">
              {user?.student?.course} — Semester {user?.student?.semester} &nbsp;·&nbsp; ID: {user?.student?.studentId}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">My Room</CardTitle>
            <div className="p-2 rounded-md bg-blue-500/10"><BedDouble className="h-4 w-4 text-blue-500" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeAllocation ? `Room ${activeAllocation.roomNumber}` : "Not Allocated"}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {activeAllocation ? `Since ${activeAllocation.checkInDate}` : "Contact admin for allocation"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Dues Pending</CardTitle>
            <div className="p-2 rounded-md bg-destructive/10"><Receipt className="h-4 w-4 text-destructive" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs {totalDue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">{pendingFees.length} unpaid fee(s)</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">My Complaints</CardTitle>
            <div className="p-2 rounded-md bg-amber-500/10"><AlertTriangle className="h-4 w-4 text-amber-500" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openComplaints.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Active / under review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Visitors Today</CardTitle>
            <div className="p-2 rounded-md bg-green-500/10"><UserRoundCheck className="h-4 w-4 text-green-500" /></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayVisitors.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Logged today</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending fees + recent complaints */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pending Fees</CardTitle>
          </CardHeader>
          <CardContent>
            {pendingFees.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No pending fees. All clear!</p>
            ) : (
              <div className="space-y-3">
                {pendingFees.slice(0, 5).map((fee) => (
                  <div key={fee.id} className="flex items-center justify-between p-3 rounded-md border bg-muted/20">
                    <div>
                      <p className="text-sm font-medium capitalize">{fee.feeType.replace("_", " ")}</p>
                      <p className="text-xs text-muted-foreground">{fee.month} — Due: {fee.dueDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">Rs {fee.amount.toLocaleString()}</p>
                      <Badge variant={fee.status === "overdue" ? "destructive" : "outline"} className="text-xs mt-1">
                        {fee.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">My Recent Complaints</CardTitle>
          </CardHeader>
          <CardContent>
            {(complaints?.length ?? 0) === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No complaints filed yet.</p>
            ) : (
              <div className="space-y-3">
                {(complaints ?? []).slice(0, 4).map((c) => (
                  <div key={c.id} className="flex items-start justify-between p-3 rounded-md border bg-muted/20">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{c.title}</p>
                      <p className="text-xs text-muted-foreground capitalize">{c.category}</p>
                    </div>
                    <Badge
                      className={`text-xs ml-2 flex-shrink-0 ${
                        c.status === "resolved" || c.status === "closed"
                          ? "bg-green-500/10 text-green-700"
                          : c.status === "in_progress"
                          ? "bg-blue-500/10 text-blue-700"
                          : "bg-amber-500/10 text-amber-700"
                      }`}
                    >
                      {c.status.replace("_", " ")}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
