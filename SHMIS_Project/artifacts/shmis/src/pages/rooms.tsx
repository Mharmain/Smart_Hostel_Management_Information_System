import { useState } from "react";
import { useListRooms, getListRoomsQueryKey, useCreateRoom, useDeleteRoom, useUpdateRoom } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Edit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function Rooms() {
  const { data: rooms, isLoading } = useListRooms({}, { query: { queryKey: getListRoomsQueryKey() } });
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const createMutation = useCreateRoom();
  const deleteMutation = useDeleteRoom();
  const updateMutation = useUpdateRoom();

  const [formData, setFormData] = useState<{
    roomNumber: string;
    floor: string;
    type: "single" | "double" | "triple";
    capacity: string;
    monthlyFee: string;
  }>({
    roomNumber: "",
    floor: "1",
    type: "double",
    capacity: "2",
    monthlyFee: ""
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({ 
      data: { 
        roomNumber: formData.roomNumber,
        floor: parseInt(formData.floor),
        type: formData.type,
        capacity: parseInt(formData.capacity),
        monthlyFee: parseInt(formData.monthlyFee),
        status: "available"
      } 
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListRoomsQueryKey() });
        setIsAddOpen(false);
        toast({ title: "Room added successfully" });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this room?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListRoomsQueryKey() });
          toast({ title: "Room deleted" });
        }
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'available': return 'bg-green-500/10 text-green-700 dark:text-green-400';
      case 'occupied': return 'bg-blue-500/10 text-blue-700 dark:text-blue-400';
      case 'maintenance': return 'bg-orange-500/10 text-orange-700 dark:text-orange-400';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Room Management</h1>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto"><Plus className="mr-2 h-4 w-4" /> Add Room</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Room</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Room Number</Label>
                  <Input required value={formData.roomNumber} onChange={e => setFormData({...formData, roomNumber: e.target.value})} placeholder="e.g. A-101" />
                </div>
                <div className="space-y-2">
                  <Label>Floor</Label>
                  <Input type="number" required value={formData.floor} onChange={e => setFormData({...formData, floor: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={formData.type} onValueChange={(v: any) => setFormData({...formData, type: v})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="double">Double</SelectItem>
                      <SelectItem value="triple">Triple</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Capacity</Label>
                  <Input type="number" required value={formData.capacity} onChange={e => setFormData({...formData, capacity: e.target.value})} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Monthly Fee (PKR)</Label>
                  <Input type="number" required value={formData.monthlyFee} onChange={e => setFormData({...formData, monthlyFee: e.target.value})} placeholder="e.g. 15000" />
                </div>
              </div>
              <div className="pt-4 flex justify-end">
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? "Adding..." : "Add Room"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {isLoading ? (
          Array.from({length: 8}).map((_, i) => (
            <Card key={i}>
              <CardHeader className="pb-2"><Skeleton className="h-5 w-24" /></CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3" />
              </CardContent>
            </Card>
          ))
        ) : rooms?.length === 0 ? (
          <div className="col-span-full py-12 text-center text-muted-foreground border-2 border-dashed rounded-lg">
            No rooms found. Add some rooms to get started.
          </div>
        ) : (
          rooms?.map((room) => (
            <Card key={room.id} className="overflow-hidden flex flex-col">
              <CardHeader className="pb-2 bg-muted/30 border-b">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl text-primary">{room.roomNumber}</CardTitle>
                    <div className="text-xs text-muted-foreground mt-1">Floor {room.floor} • {room.type}</div>
                  </div>
                  <Badge variant="outline" className={getStatusColor(room.status)}>
                    {room.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Occupancy</span>
                    <span className="font-medium">{room.occupancy} / {room.capacity}</span>
                  </div>
                  <div className="w-full bg-secondary/20 rounded-full h-2">
                    <div 
                      className="bg-secondary h-2 rounded-full" 
                      style={{ width: `${(room.occupancy / room.capacity) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm mt-4">
                    <span className="text-muted-foreground">Fee</span>
                    <span className="font-medium">Rs {room.monthlyFee.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-4 border-t border-border/50">
                  <Button variant="ghost" size="sm" className="h-8 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(room.id)}>
                    <Trash2 className="h-4 w-4 mr-1" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
