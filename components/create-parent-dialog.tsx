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
import { Edit, Plus, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import useSchoolStore from "@/utils/stores/useSchoolStore";
import api from "@/utils/api";

interface ParentFormData {
  fullName: string;
  email: string;
  phone: string;
  wardIds: string[];
  status: string;
}

export default function CreateParentDialog({
  onParentCreated,
}: {
  onParentCreated: (parent: any) => void;
}) {
  const [open, setOpen] = useState<boolean>(false);
  const [wards, setWards] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const students = useSchoolStore((state) => state.school?.students || []);
  const user = useSchoolStore((state) => state.user);

  // Handler for multi-select using Select
  const handleWardSelect = (studentId: string) => {
    setWards((prev) => {
      const alreadySelected = prev.includes(studentId);
      return alreadySelected
        ? prev.filter((id) => id !== studentId) // remove if exists
        : [...prev, studentId]; // add if not exists
    });
  };

  async function handleCreateNewParent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");

    const parentDetails = {
      wards,
      name,
      email,
      phone,
      password: "26password",
      schoolId: user?.schoolId,
      role: "PARENT",
    };

    console.log("parent details:", parentDetails);

    try {
      setLoading(true);
      const response = await api.post("/users/register", parentDetails);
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
          Add Parent
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">Create New Parent</DialogTitle>
          <DialogDescription>Add a new parent to the system</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleCreateNewParent} className="space-y-4">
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
              id="phone"
              placeholder="Enter phone number"
              name="phone"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-blue-700">Assign Wards (Students)</Label>
            <Select
              value=""
              onValueChange={handleWardSelect}
              // allow clearing selection
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue placeholder="Select students (wards)" />
              </SelectTrigger>
              <SelectContent>
                {students.map((student) => (
                  <SelectItem
                    key={student.id}
                    value={student.id}
                    disabled={wards.includes(student.id)} // disables if already selected
                  >
                    {student.fullName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {/* Show selected students as chips or list */}
            <div className="flex flex-wrap gap-2 mt-2">
              {wards.map((id) => {
                const student = students.find((s) => s.id === id);
                return (
                  <span
                    key={id}
                    className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs flex items-center"
                  >
                    {student?.fullName || id}
                    <button
                      type="button"
                      className="ml-1 text-red-500"
                      onClick={() =>
                        setWards((prev) => prev.filter((sid) => sid !== id))
                      }
                    >
                      ×
                    </button>
                  </span>
                );
              })}
            </div>
          </div>

          <Button
            disabled={loading}
            type="submit"
            className="w-full flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Create Parent
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EditParentDialog({
  parent,
  onUpdate,
}: {
  parent: any;
  onUpdate: (data: any) => void;
}) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: parent.fullName,
    email: parent.email,
    phone: parent.phone,
    status: parent.status,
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
          <DialogTitle className="text-blue-900">Edit Parent</DialogTitle>
          <DialogDescription>Update parent information</DialogDescription>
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
            Update Parent
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
