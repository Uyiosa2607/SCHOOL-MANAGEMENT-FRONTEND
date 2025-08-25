import api from "@/utils/api";
import useSchoolStore from "@/utils/stores/useSchoolStore";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { DialogHeader } from "./ui/dialog";

export default function CreateStudentDialog({
  onStudentCreated,
}: {
  onStudentCreated: (student: any) => void;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const school = useSchoolStore((state) => state.school);
  const user = useSchoolStore((state) => state.user);

  async function handleRegisterStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const birthDate = formData.get("date");
    const guardianName = formData.get("guardianName");
    const guardianEmail = formData.get("guardianEmail");
    const guardianPhone = formData.get("guardianPhone");
    const classroom = formData.get("classroom");
    const password = formData.get("password");
    const formDetails = {
      name,
      email,
      birthDate,
      guardianName,
      guardianEmail,
      guardianPhone,
      schoolId: user?.schoolId,
      classId: classroom,
      password,
      role: "STUDENT",
    };
    console.log("form details:", formDetails);
    try {
      const res = await api.post("/users/register", formDetails);
      setLoading(true);
      return alert("student created successfully");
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
          Add Student
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-blue-900">
            Create New Student
          </DialogTitle>
          <DialogDescription>Add a new student to the system</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleRegisterStudent} className="space-y-4">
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
            <Label htmlFor="birthDate" className="text-blue-700">
              Birth Date
            </Label>
            <Input
              id="birthDate"
              type="date"
              name="date"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="guardianName" className="text-blue-700">
              Guardian Name
            </Label>
            <Input
              id="guardianName"
              placeholder="Guardian name"
              name="guardianName"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="guardianEmail" className="text-blue-700">
              Guardian Email
            </Label>
            <Input
              id="guardianEmail"
              name="guardianEmail"
              type="email"
              placeholder="Guardian email"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="guardianPhone" className="text-blue-700">
              Guardian Phone
            </Label>
            <Input
              id="guardianPhone"
              name="guardianPhone"
              placeholder="Guardian phone"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-blue-700">
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              defaultValue="26password"
              placeholder="Guardian email"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="classroom" className="text-blue-700">
              Classroom
            </Label>
            <Select name="classroom">
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue placeholder="Select classroom" />
              </SelectTrigger>
              <SelectContent>
                {school?.classes.map((cls) => (
                  <SelectItem key={cls.id} value={cls.id}>
                    {cls.name}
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
            Create Student
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
