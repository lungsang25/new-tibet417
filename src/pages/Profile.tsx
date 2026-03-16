import { useState } from "react";
import { User, Package, LogIn, UserPlus } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

type Tab = "login" | "signup" | "profile";

const Profile = () => {
  const [tab, setTab] = useState<Tab>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    toast.success("Logged in successfully!");
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    toast.success("Account created successfully!");
  };

  if (isLoggedIn) {
    return (
      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-2xl">
        <h1 className="font-display text-4xl font-bold text-foreground mb-8">My Account</h1>

        <div className="space-y-6">
          <div className="bg-card border rounded-sm p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-muted-foreground" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold">John Doe</h2>
                <p className="text-sm text-muted-foreground">john@example.com</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Full Name</label>
                <input type="text" defaultValue="John Doe" className="w-full mt-1 px-3 py-2 bg-background border rounded-sm text-sm" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Email</label>
                <input type="email" defaultValue="john@example.com" className="w-full mt-1 px-3 py-2 bg-background border rounded-sm text-sm" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Phone</label>
                <input type="tel" defaultValue="+1 234 567 890" className="w-full mt-1 px-3 py-2 bg-background border rounded-sm text-sm" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Address</label>
                <input type="text" defaultValue="123 Mountain St" className="w-full mt-1 px-3 py-2 bg-background border rounded-sm text-sm" />
              </div>
            </div>
            <button
              onClick={() => toast.success("Profile updated!")}
              className="mt-4 bg-primary text-primary-foreground px-6 py-2 text-sm font-medium rounded-sm hover:bg-primary/90 transition-colors"
            >
              Save Changes
            </button>
          </div>

          {/* Mock orders */}
          <div className="bg-card border rounded-sm p-6">
            <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
              <Package className="w-5 h-5" /> Order History
            </h2>
            <div className="space-y-3">
              {[
                { id: "#T417-001", date: "Mar 10, 2026", total: "$180", status: "Delivered" },
                { id: "#T417-002", date: "Mar 5, 2026", total: "$95", status: "Shipped" },
              ].map((order) => (
                <div key={order.id} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div>
                    <p className="text-sm font-medium">{order.id}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{order.total}</p>
                    <p className="text-xs text-badge-new font-medium">{order.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setIsLoggedIn(false);
              toast.success("Logged out");
            }}
            className="text-sm text-destructive hover:underline"
          >
            Log Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setTab("login")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-sm transition-colors ${
            tab === "login" ? "bg-primary text-primary-foreground" : "border text-foreground"
          }`}
        >
          <LogIn className="w-4 h-4" /> Login
        </button>
        <button
          onClick={() => setTab("signup")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-sm transition-colors ${
            tab === "signup" ? "bg-primary text-primary-foreground" : "border text-foreground"
          }`}
        >
          <UserPlus className="w-4 h-4" /> Sign Up
        </button>
      </div>

      {tab === "login" ? (
        <motion.form
          key="login"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleLogin}
          className="space-y-4"
        >
          <h1 className="font-display text-3xl font-bold">Welcome Back</h1>
          <div>
            <label className="text-sm text-muted-foreground">Email</label>
            <input type="email" required className="w-full mt-1 px-3 py-2.5 bg-background border rounded-sm text-sm" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Password</label>
            <input type="password" required className="w-full mt-1 px-3 py-2.5 bg-background border rounded-sm text-sm" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-primary text-primary-foreground py-3 text-sm font-medium rounded-sm hover:bg-primary/90 transition-colors">
            LOG IN
          </button>
        </motion.form>
      ) : (
        <motion.form
          key="signup"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSignup}
          className="space-y-4"
        >
          <h1 className="font-display text-3xl font-bold">Create Account</h1>
          <div>
            <label className="text-sm text-muted-foreground">Full Name</label>
            <input type="text" required className="w-full mt-1 px-3 py-2.5 bg-background border rounded-sm text-sm" placeholder="John Doe" />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Email</label>
            <input type="email" required className="w-full mt-1 px-3 py-2.5 bg-background border rounded-sm text-sm" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Password</label>
            <input type="password" required className="w-full mt-1 px-3 py-2.5 bg-background border rounded-sm text-sm" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-primary text-primary-foreground py-3 text-sm font-medium rounded-sm hover:bg-primary/90 transition-colors">
            CREATE ACCOUNT
          </button>
        </motion.form>
      )}
    </div>
  );
};

export default Profile;
