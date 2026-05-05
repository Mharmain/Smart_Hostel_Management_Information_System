import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import {
  useListComplaints, getListComplaintsQueryKey,
  useCreateComplaint,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function StudentComplaints() {
  const { user } = useAuth();
  const studentDbId = user?.studentId ?? 0;
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const { data: complaints, isLoading } = useListComplaints(
    { studentId: studentDbId },
    { query: { queryKey: getListComplaintsQueryKey({ studentId: studentDbId }) } }
  );
  const createMutation = useCreateComplaint();

  const [formData, setFormData] = useState({
    category: "maintenance" as any,
    title: "",
    description: "",
    priority: "medium" as any,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(
      { data: { ...formData, studentId: studentDbId } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListComplaintsQueryKey() });
          setIsOpen(false);
          setFormData({ category: "maintenance", title: "", description: "", priority: "medium" });
          toast({ title: "Complaint filed successfully" });
        },
        onError: () => toast({ title: "Failed to file complaint", variant: "destructive" }),
      }
    );
  };

  const statusColor = (s: string) => {
    if (s === "resolved" || s === "closed") return "bg-green-500/10 text-green-700";
    if (s === "in_progress") return "bg-blue-500/10 text-blue-700";
    return "bg-amber-500/10 text-amber-700";
  };

  const priorityColor = (p: string) => {
    if (p === "high") return "destructive";
    if (p === "medium") return "outline";
    return "secondary";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-file-complaint">
              <Plus className="h-4 w-4 mr-2" /> File Complaint
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>File a New Complaint</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <Label>Category</Label>
                <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["maintenance", "food", "noise", "cleanliness", "security", "other"].map((c) => (
                      <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label>Priority</Label>
                <Select value={formData.priority} onValueChange={(v) => setFormData({ ...formData, priority: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label>Title</Label>
                <Input data-testid="input-complaint-title" placeholder="Brief title" value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
              </div>
              <div className="space-y-1">
                <Label>Description</Label>
                <Textarea data-testid="input-complaint-description" placeholder="Describe the issue in detail..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })} required rows={4} />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? "Submitting..." : "Submit Complaint"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-muted-foreground" />
            My Complaints
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 w-full" />)}</div>
          ) : (complaints?.length ?? 0) === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              <MessageSquare className="h-8 w-8 mx-auto mb-3 opacity-30" />
              <p>No complaints filed yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {complaints?.map((c) => (
                <div key={c.id} data-testid={`row-complaint-${c.id}`}
                  className="p-4 rounded-lg border bg-muted/10 hover:bg-muted/20 transition-colors">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{c.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{c.description}</p>
                      <p className="text-xs text-muted-foreground/60 mt-1 capitalize">{c.category} · {new Date(c.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <Badge className={`text-xs ${statusColor(c.status)}`}>{c.status.replace("_", " ")}</Badge>
                      <Badge variant={priorityColor(c.priority) as any} className="text-xs">{c.priority}</Badge>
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
