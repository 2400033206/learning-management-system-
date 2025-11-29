// src/LoginPage.tsx
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { BookOpen, User, Lock, GraduationCap, Users, Shield } from "lucide-react";

export interface UserInfo {
  id: string;
  name: string;
  role: "student" | "faculty" | "admin";
}

interface LoginPageProps {
  onLogin: (userInfo: UserInfo) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [userRole, setUserRole] = useState<"student" | "faculty" | "admin">("student");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onLogin({
      id: userId,
      name: `${userRole} User`,
      role: userRole,
    });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: "linear-gradient(135deg, #f3e8ff 0%, #ffffff 60%)",
      }}
    >
      <div className="w-full max-w-5xl flex items-center gap-0">
        
        {/* LEFT LOGO SECTION */}
        <div
          style={{
            flex: 0.9,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "rgba(200,170,255,0.30)",  // light purple
            padding: "30px 20px",
            borderRadius: "20px 0 0 20px",
            height: "430px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            {/* New Logo Style */}
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: "22px",
                background: "rgba(180,140,255,0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
                marginBottom: 12,
                boxShadow: "0 4px 15px rgba(120,60,255,0.2)",
              }}
            >
              <BookOpen className="h-10 w-10 text-white" />
            </div>

            <h2 style={{ fontSize: 24, fontWeight: 700, color: "#3d2e57" }}>
              EduPortal Login
            </h2>

            <p style={{ marginTop: 6, fontSize: 14, color: "#4a4a4a" }}>
              Access courses, materials and updates easily.
            </p>
          </div>
        </div>

        {/* DIVIDER LINE */}
        <div
          style={{
            width: "2px",
            height: "380px",
            background: "rgba(180,140,255,0.50)",
            margin: "0 20px",
            borderRadius: 2,
          }}
        />

        {/* LOGIN BOX */}
        <div style={{ flex: 1.3 }}>
          <Card
            className="shadow-xl"
            style={{
              borderRadius: 20,
              padding: "5px 5px",
              border: "1px solid rgba(167,139,250,0.12)",
              background: "white",
              width: 420,
              margin: "0 auto",
            }}
          >
            <CardHeader>
              <CardTitle className="text-center text-xl">Welcome Back</CardTitle>
              <CardDescription className="text-center">
                Login to continue
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* USER ID */}
                <div>
                  <Label>User ID</Label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-purple-400" />
                    <Input
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      required
                      placeholder="Enter user ID"
                      className="pl-10 h-12 rounded-xl"
                    />
                  </div>
                </div>

                {/* ROLE */}
                <div>
                  <Label>Role</Label>
                  <Select value={userRole} onValueChange={(e: any) => setUserRole(e)}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Choose role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="faculty">Faculty</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* PASSWORD */}
                <div>
                  <Label>Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-purple-400" />
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="Enter password"
                      className="pl-10 h-12 rounded-xl"
                    />
                  </div>
                </div>

                {/* BUTTON */}
                <Button
                  type="submit"
                  className="w-full h-12 rounded-xl"
                  style={{
                    background: "linear-gradient(90deg,#b892ff,#a87bff)",
                    border: "none",
                  }}
                >
                  Login
                </Button>

                {/* HELP LINE */}
                <p className="text-center text-sm text-gray-500 mt-2">
                  Need help? Contact your IT support team anytime for login issues.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
