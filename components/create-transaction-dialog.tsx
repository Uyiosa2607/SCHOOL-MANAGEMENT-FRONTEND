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
import { Plus } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import api from "@/lib/api";
import useSchoolStore from "@/lib/stores/useSchoolStore";

export function CreateTransactionDialog() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [type, setType] = useState<string>("");
  const [studentId, setStudentId] = useState<string>("");
  const students = useSchoolStore((state) => state.school?.students);

  async function handleCreateTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const amount = formData.get("amount");
    const date = formData.get("date");

    const transactionDetails = {
      amount,
      date,
      type,
      studentId,
    };
    try {
      setLoading(true);
      const response = await api.post(
        "/transactions/add-transaction",
        transactionDetails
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
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Transaction
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">
            Create New Transaction
          </DialogTitle>
          <DialogDescription>Add a new transaction record</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleCreateTransaction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="student" className="text-blue-700">
              Student
            </Label>
            <Select onValueChange={(value) => setStudentId(value)}>
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue placeholder="Select student" />
              </SelectTrigger>
              <SelectContent>
                {students?.map((student) => (
                  <SelectItem key={student.id} value={student.id}>
                    {student?.fullName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount" className="text-blue-700">
              Amount
            </Label>
            <Input
              id="amount"
              placeholder="Enter amount (e.g., $500)"
              name="amount"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type" className="text-blue-700">
              Type
            </Label>
            <Select
              value={type}
              onValueChange={(value) => setType(value)}
              name="type
             "
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Tuition">Tuition</SelectItem>
                <SelectItem value="Books">Books</SelectItem>
                <SelectItem value="Lab Fee">Lab Fee</SelectItem>
                <SelectItem value="Transport">Transport</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-blue-700">
              Date
            </Label>
            <Input
              id="date"
              type="date"
              name="date"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <Button
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Create Transaction
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
