"use client";

import { FormEvent, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Select,
} from "./ui/select";
import { Plus, Eye, Edit } from "lucide-react";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";

import api from "@/utils/api";
import useSchoolStore from "@/utils/stores/useSchoolStore";

export default function CreateTeacherDialog() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const user = useSchoolStore((state) => state.user);

  async function createNewTeacher(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");

    const teacherDetails = {
      name,
      email,
      phone,
      schoolId: user?.schoolId,
      password: "26password",
      role: "TEACHER",
    };

    try {
      setLoading(true);
      const response = await api.post("/users/register", teacherDetails);
      console.log("response:", response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Teacher
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">
            Create New Teacher
          </DialogTitle>
          <DialogDescription>Add a new teacher to the system</DialogDescription>
        </DialogHeader>
        <form onSubmit={createNewTeacher} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-blue-700">
              Full Name
            </Label>
            <Input
              id="fullName"
              placeholder="Enter full name"
              name="name"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-blue-700">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email"
              name="email"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-blue-700">
              Phone
            </Label>
            <Input
              name="phone"
              id="phone"
              placeholder="Enter phone number"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <Button
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Create Teacher
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function ViewTeacherDialog({ teacher }: { teacher: any }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent"
        >
          <Eye className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">Teacher Details</DialogTitle>
          <DialogDescription>{teacher.fullName}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="font-medium text-blue-700">Email:</Label>
              <p className="text-sm text-gray-600">{teacher.email}</p>
            </div>
            <div>
              <Label className="font-medium text-blue-700">Phone:</Label>
              <p className="text-sm text-gray-600">{teacher.phone}</p>
            </div>
            <div>
              <Label className="font-medium text-blue-700">Status:</Label>
              <Badge
                variant={teacher.status === "Active" ? "default" : "secondary"}
                className="bg-blue-100 text-blue-800"
              >
                {teacher.status}
              </Badge>
            </div>
          </div>
          <div>
            <Label className="font-medium text-blue-700">Subjects:</Label>
            {/* <p className="text-sm text-gray-600">
              {teacher.subjects.join(", ")}
            </p> */}
          </div>
          <div>
            <Label className="font-medium text-blue-700">Classrooms:</Label>
            {/* <p className="text-sm text-gray-600">
              {teacher.classrooms.join(", ")}
            </p> */}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function EditTeacherDialog({
  teacher,
  onUpdate,
}: {
  teacher: any;
  onUpdate: (data: any) => void;
}) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: teacher.fullName,
    email: teacher.email,
    phone: teacher.phone,
    status: teacher.status,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent"
        >
          <Edit className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">Edit Teacher</DialogTitle>
          <DialogDescription>Update teacher information</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-blue-700">
              Full Name
            </Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-blue-700">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-blue-700">
              Phone
            </Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-blue-700">
              Status
            </Label>
            <Select
              value={formData.status}
              onValueChange={(value) =>
                setFormData({ ...formData, status: value })
              }
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
                <SelectItem value="Suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Update Teacher
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
