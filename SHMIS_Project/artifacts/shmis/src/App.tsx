import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { AuthProvider, useAuth } from "@/context/auth-context";
import { Layout } from "@/components/layout";

import LoginPage from "@/pages/login";
import NotFound from "@/pages/not-found";

// Admin pages
import Dashboard from "@/pages/dashboard";
import Students from "@/pages/students";
import Rooms from "@/pages/rooms";
import Allocations from "@/pages/allocations";
import Fees from "@/pages/fees";
import Complaints from "@/pages/complaints";
import Visitors from "@/pages/visitors";

// Student pages
import StudentDashboard from "@/pages/student-dashboard";
import StudentFees from "@/pages/student-fees";
import StudentComplaints from "@/pages/student-complaints";
import StudentVisitors from "@/pages/student-visitors";

const queryClient = new QueryClient();

function AdminRouter() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/students" component={Students} />
      <Route path="/rooms" component={Rooms} />
      <Route path="/allocations" component={Allocations} />
      <Route path="/fees" component={Fees} />
      <Route path="/complaints" component={Complaints} />
      <Route path="/visitors" component={Visitors} />
      <Route component={NotFound} />
    </Switch>
  );
}

function StudentRouter() {
  return (
    <Switch>
      <Route path="/" component={StudentDashboard} />
      <Route path="/my-fees" component={StudentFees} />
      <Route path="/my-complaints" component={StudentComplaints} />
      <Route path="/my-visitors" component={StudentVisitors} />
      <Route path="/students"><Redirect to="/" /></Route>
      <Route path="/rooms"><Redirect to="/" /></Route>
      <Route path="/allocations"><Redirect to="/" /></Route>
      <Route path="/fees"><Redirect to="/my-fees" /></Route>
      <Route path="/complaints"><Redirect to="/my-complaints" /></Route>
      <Route path="/visitors"><Redirect to="/my-visitors" /></Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sidebar">
        <div className="space-y-3 w-48">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <Layout>
      {user.role === "admin" ? <AdminRouter /> : <StudentRouter />}
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <AppContent />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
