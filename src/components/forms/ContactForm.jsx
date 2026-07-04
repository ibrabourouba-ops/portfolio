import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "../ui/Button";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Please add a short subject."),
  message: z.string().trim().min(10, "Message should be at least 10 characters."),
});

const FIELD_CLASS =
  "w-full rounded-xl border border-ink/10 dark:border-white/10 bg-white/60 dark:bg-white/5 px-4 py-3 text-sm text-ink dark:text-paper placeholder:text-ink/40 dark:placeholder:text-paper/40 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

export function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values) {
    setStatus("submitting");
    try {
      // Wire this up to your backend, EmailJS, or a serverless function.
      // Example (EmailJS):
      // await emailjs.send(SERVICE_ID, TEMPLATE_ID, values, PUBLIC_KEY);
      await new Promise((resolve) => setTimeout(resolve, 900));
      console.info("Contact form submission", values);
      setStatus("success");
      reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">
            Full name
          </label>
          <input id="name" className={FIELD_CLASS} placeholder="Jane Doe" {...register("name")} aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">
            Email
          </label>
          <input id="email" type="email" className={FIELD_CLASS} placeholder="jane@company.com" {...register("email")} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">
            Phone <span className="text-ink/40 dark:text-paper/40">(optional)</span>
          </label>
          <input id="phone" type="tel" className={FIELD_CLASS} placeholder="+1 555 000 0000" {...register("phone")} />
        </div>
        <div>
          <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">
            Subject
          </label>
          <input id="subject" className={FIELD_CLASS} placeholder="Project inquiry" {...register("subject")} aria-invalid={!!errors.subject} />
          {errors.subject && <p className="mt-1.5 text-xs text-red-500">{errors.subject.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className={FIELD_CLASS}
          placeholder="Tell me a bit about your project…"
          {...register("message")}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message.message}</p>}
      </div>

      <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? "Sending…" : (<><Send size={16} /> Send message</>)}
      </Button>

      <AnimatePresence mode="wait">
        {status === "success" && (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
            role="status"
          >
            <CheckCircle2 size={16} /> Message sent — I'll get back to you soon.
          </motion.p>
        )}
        {status === "error" && (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 text-sm font-medium text-red-500"
            role="alert"
          >
            <AlertCircle size={16} /> Something went wrong. Please try again or email me directly.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
