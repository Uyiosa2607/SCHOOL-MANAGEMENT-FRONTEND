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
import { Plus, Edit } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import useSchoolStore, { Subject } from "@/lib/stores/useSchoolStore";
import { Label } from "./ui/label";
import api from "@/lib/api";

export function CreateSubjectDialog() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);

  async function handleCreateSubject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    try {
      setLoading(true);
      const response = await api.post("/subjects/add-subject", { name });

      return console.log("response:", response.data);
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
          Add Subject
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">
            Create New Subject
          </DialogTitle>
          <DialogDescription>Add a new subject to the system</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleCreateSubject} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-blue-700">
              Subject Name
            </Label>
            <Input
              id="name"
              placeholder="Enter subject name (e.g., Mathematics)"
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

          <Button
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Create Subject
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EditSubjectDialog({ subject }: { subject: Subject }) {
  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [teacherId, setTeacherId] = useState<string>("");
  const teachers = useSchoolStore((state) => state.school?.teachers);

  async function handleEditSubject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const subjectDetails = {
      name,
      teacherId,
      subjectId: subject?.id,
    };
    try {
      setLoading(true);
      const response = await api.patch(
        "/subjects/update-subject",
        subjectDetails
      );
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
          <DialogTitle className="text-blue-900">Edit Subject</DialogTitle>
          <DialogDescription>Update subject information</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleEditSubject} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-blue-700">
              Subject Name
            </Label>
            <Input
              defaultValue={subject.name}
              id="name"
              name="name"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="teacher" className="text-blue-700">
              Assign Teacher
            </Label>
            <Select
              defaultValue={subject.teacherId}
              onValueChange={(value) => setTeacherId(value)}
              value={teacherId}
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {teachers?.map((teacher) => (
                  <SelectItem key={teacher.id} value={teacher.id}>
                    {teacher.fullName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Update Subject
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
