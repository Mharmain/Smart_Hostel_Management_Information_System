import { useState } from "react";
import { useListAllocations, getListAllocationsQueryKey, useCreateAllocation, useEndAllocation, useListStudents, getListStudentsQueryKey, useListRooms, getListRoomsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, LogOut } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";

export default function Allocations() {
  const { data: allocations, isLoading } = useListAllocations({}, { query: { queryKey: getListAllocationsQueryKey() } });
  const { data: students } = useListStudents({ status: 'active' }, { query: { queryKey: getListStudentsQueryKey({ status: 'active' }) } });
  const { data: rooms } = useListRooms({ status: 'available' }, { query: { queryKey: getListRoomsQueryKey({ status: 'available' }) } });
  
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const createMutation = useCreateAllocation();
  const endMutation = useEndAllocation();

  const [formData, setFormData] = useState({
    studentId: "",
    roomId: "",
    checkInDate: new Date().toISOString().split('T')[0]
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({ 
      data: { 
        studentId: parseInt(formData.studentId),
        roomId: parseInt(formData.roomId),
        checkInDate: new Date(formData.checkInDate).toISOString()
      } 
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAllocationsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getListRoomsQueryKey() });
        setIsAddOpen(false);
        toast({ title: "Room allocated successfully" });
      }
    });
  };

  const handleCheckout = (id: number) => {
    if (confirm("Are you sure you want to end this allocation (checkout)?")) {
      endMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListAllocationsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getListRoomsQueryKey() });
          toast({ title: "Allocation ended" });
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Room Allocations</h1>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> New Allocation</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Allocate Room</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Student</Label>
                <Select value={formData.studentId} onValueChange={(v) => setFormData({...formData, studentId: v})}>
                  <SelectTrigger><SelectValue placeholder="Select a student" /></SelectTrigger>
                  <SelectContent>
                    {students?.map(s => (
                      <SelectItem key={s.id} value={s.id.toString()}>{s.name} ({s.studentId})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Room</Label>
                <Select value={formData.roomId} onValueChange={(v) => setFormData({...formData, roomId: v})}>
                  <SelectTrigger><SelectValue placeholder="Select a room" /></SelectTrigger>
                  <SelectContent>
                    {rooms?.map(r => (
                      <SelectItem key={r.id} value={r.id.toString()}>{r.roomNumber} (Cap: {r.capacity - r.occupancy} available)</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Check-in Date</Label>
                <Input type="date" required value={formData.checkInDate} onChange={e => setFormData({...formData, checkInDate: e.target.value})} />
              </div>
              <div className="pt-4 flex justify-end">
                <Button type="submit" disabled={createMutation.isPending || !formData.studentId || !formData.roomId}>
                  {createMutation.isPending ? "Allocating..." : "Allocate Room"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground border-b">
                <tr>
                  <th className="px-4 py-3 font-medium">Student</th>
                  <th className="px-4 py-3 font-medium">Room</th>
                  <th className="px-4 py-3 font-medium">Check In</th>
                  <th className="px-4 py-3 font-medium">Check Out</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  Array.from({length: 5}).map((_, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-32" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-16" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-5 w-16 rounded-full" /></td>
                      <td className="px-4 py-3 text-right"><Skeleton className="h-8 w-24 inline-block" /></td>
                    </tr>
                  ))
                ) : allocations?.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                      No allocations found.
                    </td>
                  </tr>
                ) : (
                  allocations?.map((allocation) => (
                    <tr key={allocation.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 font-medium">{allocation.studentName}</td>
                      <td className="px-4 py-3 font-medium text-primary">{allocation.roomNumber}</td>
                      <td className="px-4 py-3">{format(new Date(allocation.checkInDate), 'MMM d, yyyy')}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {allocation.checkOutDate ? format(new Date(allocation.checkOutDate), 'MMM d, yyyy') : '-'}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={allocation.isActive ? 'default' : 'secondary'} className={allocation.isActive ? 'bg-green-500/10 text-green-700 hover:bg-green-500/20 dark:text-green-400' : ''}>
                          {allocation.isActive ? 'Active' : 'Completed'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {allocation.isActive && (
                          <Button variant="outline" size="sm" onClick={() => handleCheckout(allocation.id)}>
                            <LogOut className="h-4 w-4 mr-2" /> Checkout
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
