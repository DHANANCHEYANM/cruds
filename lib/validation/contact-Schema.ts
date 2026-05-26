// schemas/contact-schema.ts

import { z } from "zod";

export const contactSchema =
  z.object({

    name: z
      .string()
      .min(
        1,
        "Name is required"
      ),

    company: z
      .string()
      .min(
        1,
        "Company is required"
      ),

    phone: z
      .string()
      .min(
        10,
        "Phone number is required"
      ),

    email: z
      .string()
      .email(
        "Valid email is required"
      ),

    status: z
      .string()
      .min(
        1,
        "Status is required"
      ),

    notes: z
      .string()
      .max(
        500,
        "Maximum 500 characters allowed"
      )
      .optional(),

    isActive: z
      .boolean(),
  });