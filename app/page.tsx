"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Eye, EyeOff, GraduationCap, Mail } from "lucide-react";
import api from "@/utils/api";

// Import dashboard components
import AdminDashboard from "@/components/admin-dashboard";
import TeacherDashboard from "@/components/teacher-dashboard";
import StudentDashboard from "@/components/student-dashboard";
import ParentDashboard from "@/components/parent-dashboard";
import StaffDashboard from "@/components/staff-dashboard";

// Mock authentication - replace with actual API calls
const mockAuth = {
  login: async (email: string, password: string, schoolType: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock user data based on email
    const users = {
      "admin@school.com": {
        role: "ADMIN",
        name: "John Admin",
        schoolId: "1",
        schoolType,
      },
      "teacher@school.com": {
        role: "TEACHER",
        name: "Jane Teacher",
        schoolId: "1",
        schoolType,
      },
      "student@school.com": {
        role: "STUDENT",
        name: "Bob Student",
        schoolId: "1",
        schoolType,
      },
      "parent@school.com": {
        role: "PARENT",
        name: "Alice Parent",
        schoolId: "1",
        schoolType,
      },
      "staff@school.com": {
        role: "STAFF",
        name: "Mike Staff",
        schoolId: "1",
        schoolType,
      },
    };

    const user = users[email as keyof typeof users];
    if (user && password === "password") {
      return user;
    }
    throw new Error("Invalid credentials");
  },

  forgotPassword: async (email: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock validation - in real app, check if email exists
    const validEmails = [
      "admin@school.com",
      "teacher@school.com",
      "student@school.com",
      "parent@school.com",
      "staff@school.com",
    ];

    if (validEmails.includes(email)) {
      return {
        success: true,
        message: "Password reset link sent to your email",
      };
    } else {
      throw new Error("Email not found in our system");
    }
  },
};

function ForgotPasswordDialog() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const result = await mockAuth.forgotPassword(email);
      setMessage(result.message);
      setEmail("");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="link"
          className="text-blue-600 hover:text-blue-800 p-0 h-auto"
        >
          Forgot Password?
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900 flex items-center gap-2">
            <Mail className="w-5 h-5" />
            Reset Password
          </DialogTitle>
          <DialogDescription>
            Enter your email address and we'll send you a link to reset your
            password.
          </DialogDescription>
        </DialogHeader>

        {message ? (
          <div className="space-y-4">
            <Alert className="border-green-200 bg-green-50">
              <AlertDescription className="text-green-800">
                {message}
              </AlertDescription>
            </Alert>
            <Button
              onClick={() => {
                setOpen(false);
                setMessage("");
                setError("");
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="resetEmail" className="text-blue-700">
                Email Address
              </Label>
              <Input
                id="resetEmail"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-blue-200 focus:border-blue-500"
                required
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [schoolType, setSchoolType] = useState("secondary");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState<any>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const userData = await mockAuth.login(email, password, schoolType);
      setUser(userData);
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  // If user is logged in, show the appropriate dashboard
  if (user) {
    switch (user.role) {
      case "ADMIN":
        return <AdminDashboard user={user} onLogout={() => setUser(null)} />;
      case "TEACHER":
        return <TeacherDashboard user={user} />;
      case "STUDENT":
        return <StudentDashboard user={user} />;
      case "PARENT":
        return <ParentDashboard user={user} />;
      case "STAFF":
        return <StaffDashboard user={user} />;
      default:
        return <div>Unknown role</div>;
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">
            School Management
          </CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="schoolType">School Type</Label>
              <Select value={schoolType} onValueChange={setSchoolType}>
                <SelectTrigger className="border-blue-200 focus:border-blue-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="primary">Primary School</SelectItem>
                  <SelectItem value="secondary">Secondary School</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-blue-200 focus:border-blue-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-blue-200 focus:border-blue-500 pr-10"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="flex justify-end">
              <ForgotPasswordDialog />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-sm text-gray-600">
            <p className="font-medium mb-2">Demo Accounts:</p>
            <div className="space-y-1 text-xs">
              <p>Admin: admin@school.com / password</p>
              <p>Teacher: teacher@school.com / password</p>
              <p>Student: student@school.com / password</p>
              <p>Parent: parent@school.com / password</p>
              <p>Staff: staff@school.com / password</p>
            </div>
            <div className="mt-2 p-2 bg-blue-50 rounded text-xs">
              <p className="font-medium text-blue-800">School Type Info:</p>
              <p className="text-blue-700">
                Primary: Parents can submit assignments for students
              </p>
              <p className="text-blue-700">
                Secondary: Students submit their own assignments
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
