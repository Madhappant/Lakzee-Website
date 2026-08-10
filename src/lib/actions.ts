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
    // Lead Delivery Pipeline Configuration
    const dbUrl = process.env["DATABASE_URL"];
    const emailKey = process.env["RESEND_API_KEY"];

    if (!dbUrl || !emailKey) {
      // No credentials provided.
      // Do not fake a successful submission.
      return {
        success: false,
        error: "Unable to submit right now. Please call or WhatsApp Lakzee Fitness directly.",
      };
    }

    // In a production environment with credentials, you would insert into MongoDB here:
    // await db.collection("leads").insertOne({ ...data, type: "contact", status: "NEW", createdAt: new Date() })
    // await resend.emails.send({ ... })

    console.log("Mock Lead Inserted:", data);
    return { success: true };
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
    // Lead Delivery Pipeline Configuration
    const dbUrl = process.env["DATABASE_URL"];
    const emailKey = process.env["RESEND_API_KEY"];

    if (!dbUrl || !emailKey) {
      // No credentials provided.
      return {
        success: false,
        error: "Unable to submit right now. Please call or WhatsApp Lakzee Fitness directly.",
      };
    }

    // In a production environment with credentials, you would insert into MongoDB here:
    // await db.collection("leads").insertOne({ ...data, type: "prebooking", status: "NEW", createdAt: new Date() })
    // await resend.emails.send({ ... })

    console.log("Mock Prebooking Inserted:", data);
    return { success: true };
  });
