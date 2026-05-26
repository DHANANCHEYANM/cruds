"use client";

import { useForm } from "react-hook-form";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

import { useState } from "react";

import Link from "next/link";

import { Button } from "@/components/ui/button";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";

import { Textarea } from "@/components/ui/textarea";

import { Switch } from "@/components/ui/switch";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  ArrowLeft,
  Loader2,
  Users,
  CheckCircle2,
} from "lucide-react";

// =========================
// TYPES
// =========================

interface ContactFormValues {

  name: string;

  company: string;

  phone: string;

  email: string;

  status: string;

  notes?: string;

  isActive: boolean;
}

interface ContactFormProps {

  mode: "create" | "edit";

  contactId?: number;

  defaultValues?: Partial<ContactFormValues>;
}

// =========================
// COMPONENT
// =========================

export function ContactForm({

  mode,

  contactId,

  defaultValues,

}: ContactFormProps) {

  const router = useRouter();

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  // =========================
  // FORM
  // =========================

  const form =
    useForm<ContactFormValues>({
      defaultValues: {

        name: "",

        company: "",

        phone: "",

        email: "",

        status: "Active",

        notes: "",

        isActive: true,

        ...defaultValues,
      },
    });

  // =========================
  // SUBMIT
  // =========================

  const onSubmit = async (
    data: ContactFormValues
  ) => {

    setIsSubmitting(true);

    try {

      const response = await fetch(
        "/api/contact",
        {
          method:
            mode === "create"
              ? "POST"
              : "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            ...data,
            id: contactId,
          }),
        }
      );

      const result =
        await response.json();

      console.log(result);

      // ERROR

      if (!response.ok) {

        throw new Error(
          result.error ||
          "Failed to save contact"
        );
      }

      // SUCCESS

      toast.success(

        mode === "create"

          ? "Contact created successfully"

          : "Contact updated successfully"
      );

      // REFRESH

      router.refresh();

      // REDIRECT

      router.push(
        "/cruds"
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Something went wrong"
      );

    } finally {

      setIsSubmitting(false);
    }
  };

  // =========================
  // UI
  // =========================

  return (

    <div className="min-h-screen bg-black text-white">

      <div className="p-4 md:p-8">

        {/* HEADER */}

        <div className="mb-8">

          <div className="flex items-center gap-4 mb-4">

            <Link
              href="/cruds"
              className="text-gray-400 hover:text-white transition-colors"
            >

              <ArrowLeft className="w-5 h-5" />

            </Link>

            <h1 className="text-2xl font-bold tracking-tight">

              {
                mode === "create"

                  ? "Create Contact"

                  : "Edit Contact"
              }

            </h1>

          </div>

          <p className="text-sm text-gray-400">

            {
              mode === "create"

                ? "Add a new contact"

                : "Update contact details"
            }

          </p>

        </div>

        {/* FORM */}

        <Form {...form}>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6"
          >

            <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 space-y-5">

              {/* NAME */}

              <FormField
                control={form.control}
                name="name"
                rules={{
                  required:
                    "Name is required",
                }}
                render={({ field }) => (

                  <FormItem>

                    <FormLabel className="text-gray-300">

                      Full Name

                    </FormLabel>

                    <FormControl>

                      <Input
                        {...field}
                        placeholder="Enter full name"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />

                    </FormControl>

                    <FormMessage />

                  </FormItem>
                )}
              />

              {/* COMPANY */}

              <FormField
                control={form.control}
                name="company"
                rules={{
                  required:
                    "Company is required",
                }}
                render={({ field }) => (

                  <FormItem>

                    <FormLabel className="text-gray-300">

                      Company

                    </FormLabel>

                    <FormControl>

                      <Input
                        {...field}
                        placeholder="Enter company name"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />

                    </FormControl>

                    <FormMessage />

                  </FormItem>
                )}
              />

              {/* PHONE */}

              <FormField
                control={form.control}
                name="phone"
                rules={{
                  required:
                    "Phone number is required",
                }}
                render={({ field }) => (

                  <FormItem>

                    <FormLabel className="text-gray-300">

                      Phone Number

                    </FormLabel>

                    <FormControl>

                      <Input
                        {...field}
                        placeholder="+91 9876543210"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />

                    </FormControl>

                    <FormMessage />

                  </FormItem>
                )}
              />

              {/* EMAIL */}

              <FormField
                control={form.control}
                name="email"
                rules={{
                  required:
                    "Email is required",
                }}
                render={({ field }) => (

                  <FormItem>

                    <FormLabel className="text-gray-300">

                      Email Address

                    </FormLabel>

                    <FormControl>

                      <Input
                        type="email"
                        {...field}
                        placeholder="example@gmail.com"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />

                    </FormControl>

                    <FormMessage />

                  </FormItem>
                )}
              />

              {/* STATUS */}

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (

                  <FormItem>

                    <FormLabel className="text-gray-300">

                      Status

                    </FormLabel>

                    <Select
                      onValueChange={
                        field.onChange
                      }
                      defaultValue={
                        field.value
                      }
                    >

                      <FormControl>

                        <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">

                          <SelectValue placeholder="Select status" />

                        </SelectTrigger>

                      </FormControl>

                      <SelectContent className="bg-zinc-900 border-zinc-700 text-white">

                        <SelectItem value="Active">

                          Active

                        </SelectItem>

                        <SelectItem value="Inactive">

                          Inactive

                        </SelectItem>

                        <SelectItem value="Pending">

                          Pending

                        </SelectItem>

                      </SelectContent>

                    </Select>

                  </FormItem>
                )}
              />

              {/* NOTES */}

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (

                  <FormItem>

                    <FormLabel className="text-gray-300">

                      Notes

                    </FormLabel>

                    <FormControl>

                      <Textarea
                        {...field}
                        rows={4}
                        placeholder="Enter notes"
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />

                    </FormControl>

                  </FormItem>
                )}
              />

              {/* ACTIVE */}

              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (

                  <FormItem className="flex items-center justify-between rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3">

                    <div>

                      <FormLabel className="text-gray-300">

                        Active Contact

                      </FormLabel>

                    </div>

                    <FormControl>

                      <Switch
                        checked={field.value}
                        onCheckedChange={
                          field.onChange
                        }
                      />

                    </FormControl>

                  </FormItem>
                )}
              />

            </div>

            {/* BUTTONS */}

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-6 border-t border-gray-800">

              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  router.back()
                }
                disabled={isSubmitting}
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
              >

                Cancel

              </Button>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-red-600 hover:bg-red-500 text-white"
              >

                {isSubmitting && (

                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />

                )}

                {
                  mode === "create"

                    ? (
                      <span className="flex items-center gap-2">

                        <Users className="w-4 h-4" />

                        Save Contact

                      </span>
                    )

                    : (
                      <span className="flex items-center gap-2">

                        <CheckCircle2 className="w-4 h-4" />

                        Update Contact

                      </span>
                    )
                }

              </Button>

            </div>

          </form>

        </Form>

      </div>

    </div>
  );
}