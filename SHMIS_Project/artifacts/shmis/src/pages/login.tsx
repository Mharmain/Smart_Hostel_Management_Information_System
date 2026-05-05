import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Building2, Lock, User, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await login(username, password);
    } catch (err: any) {
      setError(err.message ?? "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemo = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setError("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sidebar p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 rounded-xl bg-sidebar-primary/20 border border-sidebar-primary/30">
              <Building2 className="h-10 w-10 text-sidebar-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-sidebar-foreground tracking-tight">SHMIS</h1>
          <p className="text-sidebar-foreground/60 text-sm">Smart Hostel Management Information System</p>
        </div>

        <Card className="border-sidebar-border bg-sidebar/80 backdrop-blur shadow-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-sidebar-foreground text-lg">Sign In</CardTitle>
            <CardDescription className="text-sidebar-foreground/50">
              Enter your credentials to access the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sidebar-foreground/80 text-sm">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sidebar-foreground/40" />
                  <Input
                    id="username"
                    data-testid="input-username"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 bg-sidebar border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/30 focus-visible:ring-sidebar-primary"
                    required
                    autoComplete="username"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sidebar-foreground/80 text-sm">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sidebar-foreground/40" />
                  <Input
                    id="password"
                    data-testid="input-password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 bg-sidebar border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/30 focus-visible:ring-sidebar-primary"
                    required
                    autoComplete="current-password"
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-destructive text-sm p-3 bg-destructive/10 rounded-md border border-destructive/20">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                data-testid="button-login"
                className="w-full bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground font-medium"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Demo Credentials */}
        <Card className="border-sidebar-border bg-sidebar/50">
          <CardContent className="pt-4 pb-4">
            <p className="text-xs text-sidebar-foreground/50 mb-3 font-medium uppercase tracking-wider">Demo Credentials</p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => fillDemo("admin", "admin123")}
                className="w-full flex items-center justify-between p-2.5 rounded-md border border-sidebar-border hover:bg-sidebar-accent/30 transition-colors text-left"
              >
                <div>
                  <span className="text-sm font-medium text-sidebar-foreground">admin</span>
                  <span className="text-xs text-sidebar-foreground/40 ml-2">/ admin123</span>
                </div>
                <Badge className="bg-amber-500/20 text-amber-400 border-0 text-xs">Admin</Badge>
              </button>
              <button
                type="button"
                onClick={() => fillDemo("23k-0650", "student123")}
                className="w-full flex items-center justify-between p-2.5 rounded-md border border-sidebar-border hover:bg-sidebar-accent/30 transition-colors text-left"
              >
                <div>
                  <span className="text-sm font-medium text-sidebar-foreground">23k-0650</span>
                  <span className="text-xs text-sidebar-foreground/40 ml-2">/ student123</span>
                </div>
                <Badge className="bg-blue-500/20 text-blue-400 border-0 text-xs">Student</Badge>
              </button>
              <button
                type="button"
                onClick={() => fillDemo("23k-0582", "student123")}
                className="w-full flex items-center justify-between p-2.5 rounded-md border border-sidebar-border hover:bg-sidebar-accent/30 transition-colors text-left"
              >
                <div>
                  <span className="text-sm font-medium text-sidebar-foreground">23k-0582</span>
                  <span className="text-xs text-sidebar-foreground/40 ml-2">/ student123</span>
                </div>
                <Badge className="bg-blue-500/20 text-blue-400 border-0 text-xs">Student</Badge>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
