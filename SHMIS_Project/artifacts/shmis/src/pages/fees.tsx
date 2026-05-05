import { useState } from "react";
import { useListFees, getListFeesQueryKey, useCreateFee, usePayFee, useListStudents, getListStudentsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, CheckCircle, ReceiptText } from "lucide-react";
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

export default function Fees() {
  const [filter, setFilter] = useState<string>("all");
  const { data: fees, isLoading } = useListFees(
    filter !== "all" ? { status: filter as any } : undefined, 
    { query: { queryKey: getListFeesQueryKey(filter !== "all" ? { status: filter as any } : undefined) } }
  );
  const { data: students } = useListStudents({ status: 'active' }, { query: { queryKey: getListStudentsQueryKey({ status: 'active' }) } });
  
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const createMutation = useCreateFee();
  const payMutation = usePayFee();

  const [formData, setFormData] = useState({
    studentId: "",
    feeType: "monthly_rent" as any,
    amount: "",
    dueDate: new Date().toISOString().split('T')[0],
    month: format(new Date(), 'yyyy-MM'),
    description: ""
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({ 
      data: { 
        ...formData,
        studentId: parseInt(formData.studentId),
        amount: parseInt(formData.amount),
        dueDate: new Date(formData.dueDate).toISOString()
      } 
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListFeesQueryKey() });
        setIsAddOpen(false);
        toast({ title: "Fee record created" });
      }
    });
  };

  const handlePay = (id: number) => {
    if (confirm("Mark this fee as paid?")) {
      payMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListFeesQueryKey() });
          toast({ title: "Payment recorded successfully" });
        }
      });
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'paid': return <Badge className="bg-green-500/10 text-green-700 hover:bg-green-500/20 dark:text-green-400">Paid</Badge>;
      case 'pending': return <Badge variant="outline" className="text-secondary border-secondary">Pending</Badge>;
      case 'overdue': return <Badge variant="destructive">Overdue</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Fees & Dues</h1>
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>

          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="mr-2 h-4 w-4" /> Generate Fee</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Generate Fee Record</DialogTitle>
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
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Fee Type</Label>
                    <Select value={formData.feeType} onValueChange={(v: any) => setFormData({...formData, feeType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly_rent">Monthly Rent</SelectItem>
                        <SelectItem value="mess">Mess Charges</SelectItem>
                        <SelectItem value="utility">Utility Bill</SelectItem>
                        <SelectItem value="fine">Fine</SelectItem>
                        <SelectItem value="registration">Registration</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Amount (PKR)</Label>
                    <Input type="number" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Month</Label>
                    <Input type="month" required value={formData.month} onChange={e => setFormData({...formData, month: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Due Date</Label>
                    <Input type="date" required value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description (Optional)</Label>
                  <Input value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                </div>
                <div className="pt-4 flex justify-end">
                  <Button type="submit" disabled={createMutation.isPending || !formData.studentId}>
                    {createMutation.isPending ? "Generating..." : "Generate Fee"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground border-b">
                <tr>
                  <th className="px-4 py-3 font-medium">Student</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Month</th>
                  <th className="px-4 py-3 font-medium text-right">Amount</th>
                  <th className="px-4 py-3 font-medium">Due Date</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  Array.from({length: 5}).map((_, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-32" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-20" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-16" /></td>
                      <td className="px-4 py-3 text-right"><Skeleton className="h-4 w-16 inline-block" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-5 w-16 rounded-full" /></td>
                      <td className="px-4 py-3 text-right"><Skeleton className="h-8 w-24 inline-block" /></td>
                    </tr>
                  ))
                ) : fees?.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                      <div className="flex flex-col items-center">
                        <ReceiptText className="h-8 w-8 mb-2 opacity-50" />
                        No fee records found.
                      </div>
                    </td>
                  </tr>
                ) : (
                  fees?.map((fee) => (
                    <tr key={fee.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 font-medium">{fee.studentName}</td>
                      <td className="px-4 py-3 text-muted-foreground capitalize">{fee.feeType.replace('_', ' ')}</td>
                      <td className="px-4 py-3">{fee.month}</td>
                      <td className="px-4 py-3 font-mono font-medium text-right">Rs {fee.amount.toLocaleString()}</td>
                      <td className="px-4 py-3">{format(new Date(fee.dueDate), 'MMM d, yyyy')}</td>
                      <td className="px-4 py-3">{getStatusBadge(fee.status)}</td>
                      <td className="px-4 py-3 text-right">
                        {fee.status !== 'paid' && (
                          <Button variant="outline" size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => handlePay(fee.id)}>
                            <CheckCircle className="h-4 w-4 mr-2" /> Mark Paid
                          </Button>
                        )}
                        {fee.status === 'paid' && (
                          <span className="text-xs text-muted-foreground flex items-center justify-end">
                            Paid {fee.paidDate ? format(new Date(fee.paidDate), 'MMM d') : ''}
                          </span>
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
