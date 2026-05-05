import { useGetDashboardStats, getGetDashboardStatsQueryKey } from "@workspace/api-client-react";
import { Users, BedDouble, Receipt, AlertTriangle, UserRoundCheck, Activity, KeyRound } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { data: stats, isLoading } = useGetDashboardStats({ query: { queryKey: getGetDashboardStatsQueryKey() } });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4 rounded-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-1" />
                <Skeleton className="h-3 w-32" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      title: "Total Students",
      value: stats.totalStudents,
      description: `${stats.activeStudents} active residents`,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Occupancy Rate",
      value: `${(stats.occupancyRate * 100).toFixed(1)}%`,
      description: `${stats.occupiedRooms} / ${stats.totalRooms} rooms occupied`,
      icon: BedDouble,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Pending Dues",
      value: `Rs ${stats.totalFeesPending.toLocaleString()}`,
      description: `Collected: Rs ${stats.totalFeesCollected.toLocaleString()}`,
      icon: Receipt,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Active Issues",
      value: stats.openComplaints,
      description: "Open complaints requiring attention",
      icon: AlertTriangle,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <Card key={i} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`p-2 rounded-md ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>System Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center border-2 border-dashed rounded-md bg-muted/10 text-muted-foreground">
              [Chart Placeholder - Requires Recharts]
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-muted-foreground" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="grid grid-cols-2 gap-2">
               <div className="p-4 border rounded-md text-center hover:bg-muted/50 cursor-pointer transition-colors">
                  <UserRoundCheck className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <span className="text-sm font-medium">Log Visitor</span>
               </div>
               <div className="p-4 border rounded-md text-center hover:bg-muted/50 cursor-pointer transition-colors">
                  <KeyRound className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <span className="text-sm font-medium">Allocate Room</span>
               </div>
               <div className="p-4 border rounded-md text-center hover:bg-muted/50 cursor-pointer transition-colors">
                  <Receipt className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <span className="text-sm font-medium">Collect Fee</span>
               </div>
               <div className="p-4 border rounded-md text-center hover:bg-muted/50 cursor-pointer transition-colors">
                  <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <span className="text-sm font-medium">View Issues</span>
               </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}