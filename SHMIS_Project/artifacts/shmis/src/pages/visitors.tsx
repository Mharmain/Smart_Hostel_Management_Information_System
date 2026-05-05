import { useState } from "react";
import { useListVisitors, getListVisitorsQueryKey, useCreateVisitor, useCheckoutVisitor, useListStudents, getListStudentsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, UserRoundCheck, LogOut } from "lucide-react";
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

export default function Visitors() {
  const { data: visitors, isLoading } = useListVisitors({}, { query: { queryKey: getListVisitorsQueryKey() } });
  const { data: students } = useListStudents({ status: 'active' }, { query: { queryKey: getListStudentsQueryKey({ status: 'active' }) } });
  
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const createMutation = useCreateVisitor();
  const checkoutMutation = useCheckoutVisitor();

  const [formData, setFormData] = useState({
    studentId: "",
    visitorName: "",
    visitorPhone: "",
    relationship: "",
    purpose: "",
    checkInTime: new Date().toISOString().slice(0, 16)
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({ 
      data: { 
        ...formData,
        studentId: parseInt(formData.studentId),
        checkInTime: new Date(formData.checkInTime).toISOString()
      } 
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListVisitorsQueryKey() });
        setIsAddOpen(false);
        toast({ title: "Visitor logged successfully" });
      }
    });
  };

  const handleCheckout = (id: number) => {
    if (confirm("Checkout visitor now?")) {
      checkoutMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListVisitorsQueryKey() });
          toast({ title: "Visitor checked out" });
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Visitors Log</h1>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> Log Visitor</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Log New Visitor</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Host Student</Label>
                <Select value={formData.studentId} onValueChange={(v) => setFormData({...formData, studentId: v})}>
                  <SelectTrigger><SelectValue placeholder="Select student being visited" /></SelectTrigger>
                  <SelectContent>
                    {students?.map(s => (
                      <SelectItem key={s.id} value={s.id.toString()}>{s.name} ({s.studentId})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Visitor Name</Label>
                  <Input required value={formData.visitorName} onChange={e => setFormData({...formData, visitorName: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Visitor Phone</Label>
                  <Input required value={formData.visitorPhone} onChange={e => setFormData({...formData, visitorPhone: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Relationship</Label>
                  <Input required value={formData.relationship} onChange={e => setFormData({...formData, relationship: e.target.value})} placeholder="e.g. Father, Brother" />
                </div>
                <div className="space-y-2">
                  <Label>Purpose</Label>
                  <Input required value={formData.purpose} onChange={e => setFormData({...formData, purpose: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Check-in Time</Label>
                <Input type="datetime-local" required value={formData.checkInTime} onChange={e => setFormData({...formData, checkInTime: e.target.value})} />
              </div>
              <div className="pt-4 flex justify-end">
                <Button type="submit" disabled={createMutation.isPending || !formData.studentId}>
                  {createMutation.isPending ? "Logging..." : "Log Visitor"}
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
                  <th className="px-4 py-3 font-medium">Visitor Details</th>
                  <th className="px-4 py-3 font-medium">Visiting</th>
                  <th className="px-4 py-3 font-medium">Purpose</th>
                  <th className="px-4 py-3 font-medium">Check In</th>
                  <th className="px-4 py-3 font-medium">Check Out</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  Array.from({length: 5}).map((_, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3"><Skeleton className="h-8 w-32" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-20" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                      <td className="px-4 py-3 text-right"><Skeleton className="h-8 w-24 inline-block" /></td>
                    </tr>
                  ))
                ) : visitors?.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                      <div className="flex flex-col items-center">
                        <UserRoundCheck className="h-8 w-8 mb-2 opacity-50" />
                        No visitors found.
                      </div>
                    </td>
                  </tr>
                ) : (
                  visitors?.map((visitor) => (
                    <tr key={visitor.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-medium text-primary">{visitor.visitorName}</div>
                        <div className="text-xs text-muted-foreground">{visitor.visitorPhone} • {visitor.relationship}</div>
                      </td>
                      <td className="px-4 py-3 font-medium">{visitor.studentName}</td>
                      <td className="px-4 py-3 text-muted-foreground">{visitor.purpose}</td>
                      <td className="px-4 py-3">
                        <div className="font-medium">{format(new Date(visitor.checkInTime), 'hh:mm a')}</div>
                        <div className="text-xs text-muted-foreground">{format(new Date(visitor.checkInTime), 'MMM d, yyyy')}</div>
                      </td>
                      <td className="px-4 py-3">
                        {visitor.checkOutTime ? (
                          <>
                            <div className="font-medium">{format(new Date(visitor.checkOutTime), 'hh:mm a')}</div>
                            <div className="text-xs text-muted-foreground">{format(new Date(visitor.checkOutTime), 'MMM d, yyyy')}</div>
                          </>
                        ) : (
                          <Badge variant="outline" className="text-secondary border-secondary">In Building</Badge>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {!visitor.checkOutTime && (
                          <Button variant="outline" size="sm" onClick={() => handleCheckout(visitor.id)}>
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
