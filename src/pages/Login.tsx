import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Hexagon, Fingerprint, Shield, Eye, EyeOff, Zap, UserCog, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "user">("user");

  const persistRole = (r: "admin" | "user") => {
    localStorage.setItem("nexgile_role", r);
    localStorage.setItem("nexgile_email", email || (r === "admin" ? "admin@nexgile.com" : "operator@nexgile.com"));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    persistRole(role);
    navigate("/");
  };

  const handleDemo = () => {
    persistRole(role);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 gradient-primary relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-primary-foreground/20"
              style={{
                width: Math.random() * 300 + 50,
                height: Math.random() * 300 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: Math.random() * 4 + 3, repeat: Infinity }}
            />
          ))}
        </div>
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="h-20 w-20 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center mx-auto mb-8"
          >
            <Hexagon className="h-10 w-10 text-primary-foreground" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-bold text-primary-foreground mb-3"
          >
            Nexgile FactoryIQ
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-primary-foreground/70 text-lg max-w-sm"
          >
            Manufacturing Excellence Portal — End-to-end visibility across R&D, production, quality & supply chain
          </motion.p>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="lg:hidden flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
              <Hexagon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Nexgile FactoryIQ</h2>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Welcome back</h2>
            <p className="text-sm text-muted-foreground mt-1">Sign in to your manufacturing portal</p>
          </div>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-muted border border-border">
            <button
              type="button"
              onClick={() => setRole("user")}
              className={`h-10 rounded-md flex items-center justify-center gap-2 text-sm font-semibold transition-all ${
                role === "user"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <User className="h-4 w-4" />
              User Login
            </button>
            <button
              type="button"
              onClick={() => setRole("admin")}
              className={`h-10 rounded-md flex items-center justify-center gap-2 text-sm font-semibold transition-all ${
                role === "admin"
                  ? "bg-background text-accent shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <UserCog className="h-4 w-4" />
              Admin Login
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@nexgile.com"
                className="mt-1 w-full h-11 rounded-lg border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Password</label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 rounded-lg border border-border bg-background px-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full h-11 gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              Sign In
            </Button>
          </form>

          <div className="grid grid-cols-2 gap-3">
            <button className="h-11 rounded-lg border border-border flex items-center justify-center gap-2 text-sm font-medium text-foreground hover:bg-muted transition-colors">
              <Fingerprint className="h-4 w-4 text-secondary" />
              Biometric
            </button>
            <button className="h-11 rounded-lg border border-border flex items-center justify-center gap-2 text-sm font-medium text-foreground hover:bg-muted transition-colors">
              <Shield className="h-4 w-4 text-accent" />
              MFA Login
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center text-xs"><span className="bg-background px-3 text-muted-foreground">or</span></div>
          </div>

          <button
            onClick={handleDemo}
            className="w-full h-11 rounded-lg border-2 border-dashed border-secondary/50 flex items-center justify-center gap-2 text-sm font-semibold text-secondary hover:bg-secondary/5 transition-colors"
          >
            <Zap className="h-4 w-4" />
            Quick Demo Access
          </button>

          <p className="text-center text-xs text-muted-foreground">
            Protected by enterprise-grade security • ISO 27001
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
