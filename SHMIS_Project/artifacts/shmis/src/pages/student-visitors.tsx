import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import {
  useListVisitors, getListVisitorsQueryKey,
  useCreateVisitor, useCheckoutVisitor,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, UserRoundCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function StudentVisitors() {
  const { user } = useAuth();
  const studentDbId = user?.studentId ?? 0;
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const { data: visitors, isLoading } = useListVisitors(
    { studentId: studentDbId },
    { query: { queryKey: getListVisitorsQueryKey({ studentId: studentDbId }) } }
  );
  const createMutation = useCreateVisitor();
  const checkoutMutation = useCheckoutVisitor();

  const [form, setForm] = useState({
    visitorName: "",
    visitorPhone: "",
    relationship: "",
    purpose: "",
    checkInTime: new Date().toISOString().slice(0, 16),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(
      { data: { ...form, studentId: studentDbId, checkInTime: new Date(form.checkInTime).toISOString() } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListVisitorsQueryKey() });
          setIsOpen(false);
          setForm({ visitorName: "", visitorPhone: "", relationship: "", purpose: "", checkInTime: new Date().toISOString().slice(0, 16) });
          toast({ title: "Visitor logged successfully" });
        },
        onError: () => toast({ title: "Failed to log visitor", variant: "destructive" }),
      }
    );
  };

  const handleCheckout = (id: number) => {
    checkoutMutation.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListVisitorsQueryKey() });
        toast({ title: "Visitor checked out" });
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-log-visitor"><Plus className="h-4 w-4 mr-2" /> Log Visitor</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Log a New Visitor</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: "Visitor Name", key: "visitorName", placeholder: "Full name", testid: "input-visitor-name" },
                { label: "Phone Number", key: "visitorPhone", placeholder: "03XX-XXXXXXX", testid: "input-visitor-phone" },
                { label: "Relationship", key: "relationship", placeholder: "Father, Mother, Sibling...", testid: "input-visitor-relationship" },
                { label: "Purpose of Visit", key: "purpose", placeholder: "Monthly visit, food delivery...", testid: "input-visitor-purpose" },
              ].map(({ label, key, placeholder, testid }) => (
                <div key={key} className="space-y-1">
                  <Label>{label}</Label>
                  <Input data-testid={testid} placeholder={placeholder}
                    value={(form as any)[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })} required />
                </div>
              ))}
              <div className="space-y-1">
                <Label>Check-in Time</Label>
                <Input type="datetime-local" value={form.checkInTime}
                  onChange={(e) => setForm({ ...form, checkInTime: e.target.value })} required />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? "Logging..." : "Log Visitor"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserRoundCheck className="h-5 w-5 text-muted-foreground" /> My Visitor Log
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 w-full" />)}</div>
          ) : (visitors?.length ?? 0) === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              <UserRoundCheck className="h-8 w-8 mx-auto mb-3 opacity-30" />
              <p>No visitor records yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {visitors?.map((v) => (
                <div key={v.id} data-testid={`row-visitor-${v.id}`}
                  className="p-4 rounded-lg border bg-muted/10 hover:bg-muted/20 transition-colors">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{v.visitorName}</p>
                      <p className="text-xs text-muted-foreground">{v.relationship} · {v.visitorPhone}</p>
                      <p className="text-xs text-muted-foreground/70 mt-0.5">{v.purpose}</p>
                      <p className="text-xs text-muted-foreground/60 mt-1">
                        In: {new Date(v.checkInTime).toLocaleString()}
                        {v.checkOutTime && ` · Out: ${new Date(v.checkOutTime).toLocaleString()}`}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={v.checkOutTime ? "bg-green-500/10 text-green-700" : "bg-amber-500/10 text-amber-700"}>
                        {v.checkOutTime ? "Checked Out" : "Present"}
                      </Badge>
                      {!v.checkOutTime && (
                        <Button size="sm" variant="outline" data-testid={`button-checkout-${v.id}`}
                          onClick={() => handleCheckout(v.id)} disabled={checkoutMutation.isPending}>
                          Check Out
                        </Button>
                      )}
                    </div>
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
