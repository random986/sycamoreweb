import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen" data-testid="page-login">
      <Seo
        title="Login — SGB Institute"
        description="Login to manage your applications and registrations."
        path="/login"
      />
      <SiteHeader />

      <main className="container-pro py-16">
        <Reveal data-testid="login-card">
          <div className="max-w-xl mx-auto">
            <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro-lg">
              <div className="font-display text-2xl font-extrabold">Welcome back</div>
              <div className="mt-2 text-sm text-muted-foreground">
                Login UI is ready; backend auth endpoints are not defined in the API contract.
              </div>

              <div className="mt-6 grid gap-3" data-testid="login-form">
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="rounded-xl bg-background/40"
                  data-testid="login-username"
                />
                <Input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  type="password"
                  className="rounded-xl bg-background/40"
                  data-testid="login-password"
                />

                <Button
                  type="button"
                  onClick={() => alert("Login (demo). Implement auth endpoints to activate.")}
                  className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                  data-testid="login-submit"
                  disabled={!username.trim() || !password.trim()}
                >
                  Login
                </Button>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <button
                    type="button"
                    onClick={() => alert("Password reset (demo).")}
                    className="hover:text-foreground transition"
                    data-testid="login-forgot"
                  >
                    Forgot password?
                  </button>
                  <Link href="/register" className="hover:text-foreground transition" data-testid="login-to-register">
                    Create account
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
