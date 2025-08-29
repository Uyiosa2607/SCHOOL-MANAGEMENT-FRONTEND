"use client";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogHeader,
} from "./ui/dialog";
import {
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Select,
} from "./ui/select";
import { Plus, Edit } from "lucide-react";
import { Input } from "./ui/input";
import { FormEvent, useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import api from "@/utils/api";

export function CreateClassroomDialog() {
  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  async function handleCreteClassroom(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const capacity = formData.get("capacity");
    const teacher = formData.get("teacher");
    const classDetails = {
      name,
      capacity,
      teacher,
    };
    try {
      setLoading(true);
      const response = await api.post("/class/add-classroom", classDetails);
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
          Add Classroom
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">
            Create New Classroom
          </DialogTitle>
          <DialogDescription>
            Add a new classroom to the system
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleCreteClassroom} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-blue-700">
              Classroom Name
            </Label>
            <Input
              id="name"
              placeholder="Enter classroom name (e.g., Grade 10A)"
              name="name"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="teacher" className="text-blue-700">
              Assign Teacher
            </Label>
            <Select>
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue placeholder="Select teacher" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="teacher-1">Jane Teacher</SelectItem>
                <SelectItem value="teacher-2">John Educator</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="capacity" className="text-blue-700">
              Capacity
            </Label>
            <Input
              id="capacity"
              type="number"
              placeholder="Enter classroom capacity"
              name="capacity"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <Button
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Create Classroom
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EditClassroomDialog({
  classroom,
  onUpdate,
}: {
  classroom: any;
  onUpdate: (data: any) => void;
}) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: classroom.name,
    teacherId: classroom.teacherId,
    teacherName: classroom.teacherName,
    capacity: classroom.capacity,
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
          <DialogTitle className="text-blue-900">Edit Classroom</DialogTitle>
          <DialogDescription>Update classroom information</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-blue-700">
              Classroom Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="teacher" className="text-blue-700">
              Assign Teacher
            </Label>
            <Select
              value={formData.teacherId}
              onValueChange={(value) => {
                const teacherName =
                  value === "teacher-1" ? "Jane Teacher" : "John Educator";
                setFormData({ ...formData, teacherId: value, teacherName });
              }}
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="teacher-1">Jane Teacher</SelectItem>
                <SelectItem value="teacher-2">John Educator</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="capacity" className="text-blue-700">
              Capacity
            </Label>
            <Input
              id="capacity"
              type="number"
              value={formData.capacity}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  capacity: Number.parseInt(e.target.value) || 30,
                })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Update Classroom
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
