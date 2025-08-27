"use client";

import AdminDashboard from "@/components/admin-dashboard";
import ParentDashboard from "@/components/parent-dashboard";
import StaffDashboard from "@/components/staff-dashboard";
import StudentDashboard from "@/components/student-dashboard";
import TeacherDashboard from "@/components/teacher-dashboard";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import api from "@/utils/api";
import {
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@radix-ui/react-select";
import { GraduationCap, EyeOff, Eye, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FormEvent, useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import useSchoolStore from "@/utils/stores/useSchoolStore";

export default function Login() {
  const [schoolType, setSchoolType] = useState("secondary");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const setUser = useSchoolStore((state) => state.setUser);
  const fetchSchools = useSchoolStore((state) => state.fetchSchool);
  const user = useSchoolStore((state) => state.user);

  useEffect(() => {
    async function getAuth() {
      try {
        const res = await api.get("/auth/auth-status");
        console.log(res);
        if (res.status === 200) setUser(res.data);
        return fetchSchools(res.data);
      } catch (error) {
        console.log(error);
      }
    }
    getAuth();
  }, []);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(event.currentTarget);

    const email = formData.get("email");
    const password = formData.get("password");

    const loginCredentials = {
      email,
      password,
    };

    try {
      const userData = await api.post("/auth/login", loginCredentials);
      const userInfo = {
        id: userData.data.userDetails.id,
        role: userData.data.userDetails.role,
        schoolId: userData.data.userDetails.schoolId,
        classId: userData.data.classId,
      };
      console.log(userData);
      setUser(userInfo);
      fetchSchools(userInfo);
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  // If user is logged in, show the appropriate dashboard
  if (user) {
    switch (user.role) {
      case "SUPER_ADMIN":
        return <AdminDashboard user={user} onLogout={() => {}} />;
      case "ADMIN":
        return <AdminDashboard user={user} onLogout={() => {}} />;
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
                name="email"
                placeholder="Enter your email"
                className="border-blue-200 focus:border-blue-500"
                required
                autoComplete="email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="border-blue-200 focus:border-blue-500 pr-10"
                  required
                  autoComplete="current-password"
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
      const res = await api.post("/auth/login");
      console.log(res);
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
