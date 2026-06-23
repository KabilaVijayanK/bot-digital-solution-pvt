import { useCallback, useState, useRef } from "react";
import { LeadFormValues } from "./formSchema";
import { sendLeadEmail } from "./emailjs";
import { toast } from "sonner";

const SUBMISSION_COOLDOWN_SECONDS = 30;
const LAST_SUB_KEY = "thebot_last_submission";
const LAST_HASH_KEY = "thebot_last_hash";

function makeHash(obj: Record<string, unknown>) {
  try {
    return btoa(JSON.stringify(obj));
  } catch (e) {
    return String(Date.now());
  }
}

export function useEmailForm() {
  const [loading, setLoading] = useState(false);
  const lastAttemptRef = useRef<number | null>(null);

  const canSubmit = useCallback(() => {
    if (typeof window === "undefined" || typeof localStorage === "undefined") {
      return true;
    }
    const last = localStorage.getItem(LAST_SUB_KEY);
    if (!last) return true;
    const t = Number(last);
    if (Number.isNaN(t)) return true;
    return Date.now() - t > SUBMISSION_COOLDOWN_SECONDS * 1000;
  }, []);

  const submit = useCallback(
    async (values: LeadFormValues) => {
      if (values.hp_field) {
        // honeypot filled — silently reject
        console.warn("Spam detected via honeypot");
        return { ok: false, reason: "spam" } as const;
      }

      if (!canSubmit()) {
        toast.error("Please wait a moment before submitting again.");
        return { ok: false, reason: "cooldown" } as const;
      }

      setLoading(true);
      lastAttemptRef.current = Date.now();

      const payload = {
        full_name: values.full_name,
        company_name: values.company_name || "",
        work_email: values.work_email,
        phone_number: values.phone_number || "",
        service_interest: values.service_interest || "",
        project_budget: values.project_budget || "",
        project_description: values.project_description || "",
        submission_time: new Date().toISOString(),
        page_url: window.location.href,
      };

      const hash = makeHash(payload);
      const lastHash =
        typeof window !== "undefined" && typeof localStorage !== "undefined"
          ? localStorage.getItem(LAST_HASH_KEY)
          : null;
      if (lastHash === hash) {
        toast.error("Duplicate submission detected.");
        setLoading(false);
        return { ok: false, reason: "duplicate" } as const;
      }

      try {
        const res = await sendLeadEmail(payload);
        if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
          localStorage.setItem(LAST_SUB_KEY, String(Date.now()));
          localStorage.setItem(LAST_HASH_KEY, hash);
        }
        toast.success("Thank you. Your enquiry has been submitted successfully.");
        setLoading(false);
        return { ok: true, res } as const;
      } catch (err) {
        console.error("EmailJS send error", err);
        toast.error("Unable to send your enquiry at this moment. Please try again later.");
        setLoading(false);
        return { ok: false, reason: "send_error", err } as const;
      }
    },
    [canSubmit],
  );

  return { loading, submit, canSubmit } as const;
}

export default useEmailForm;
