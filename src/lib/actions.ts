import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  message: z.string().min(1, "Message is required"),
});

export const submitContactFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "d75d96f8-8947-4389-9290-70be77464ce3",
          subject: "New Contact Message - Lakzee Fitness",
          from_name: data.name,
          Name: data.name,
          Phone: data.phone,
          Email: data.email || "Not provided",
          Message: data.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        return { success: true };
      }
      return { success: false, error: result.message || "Failed to send message." };
    } catch (err) {
      return {
        success: false,
        error: "Unable to submit right now. Please call or WhatsApp Lakzee Fitness directly.",
      };
    }
  });

const prebookingSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  goal: z.string().min(1, "Goal is required"),
  plan: z.string().min(1, "Membership plan is required"),
  date: z.string().min(1, "Date is required"),
});

export const submitPrebookingFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => prebookingSchema.parse(data))
  .handler(async ({ data }) => {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "d75d96f8-8947-4389-9290-70be77464ce3",
          subject: "New Pre-booking - Lakzee Fitness",
          from_name: data.name,
          Name: data.name,
          Phone: data.phone,
          Email: data.email || "Not provided",
          Goal: data.goal,
          Package: data.plan,
          "Start Date": data.date,
        }),
      });

      const result = await response.json();
      if (result.success) {
        return { success: true };
      }
      return { success: false, error: result.message || "Failed to send message." };
    } catch (err) {
      return {
        success: false,
        error: "Unable to submit right now. Please call or WhatsApp Lakzee Fitness directly.",
      };
    }
  });
