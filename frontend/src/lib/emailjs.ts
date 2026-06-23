import emailjs from "@emailjs/browser";

console.log("EmailJS ENV DEBUG:", {
  VITE_EMAILJS_PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  VITE_EMAILJS_SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  VITE_EMAILJS_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
  MODE: import.meta.env.MODE,
  BASE_URL: import.meta.env.BASE_URL,
});

function getEmailJsConfig() {
  return {
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined,
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined,
    autoreplyTemplateId: import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID as string | undefined,
  };
}

function ensureTemplates(serviceId?: string, templateId?: string, autoreplyTemplateId?: string) {
  if (!serviceId || !templateId || !autoreplyTemplateId) {
    throw new Error(
      "EmailJS environment variables are not configured. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID in frontend/.env and restart the dev server.",
    );
  }
}

export type LeadData = {
  full_name: string;
  company_name?: string;
  work_email: string;
  phone_number?: string;
  service_interest?: string;
  project_budget?: string;
  project_description?: string;
  submission_time?: string; // ISO
  page_url?: string;
};

export async function sendLeadEmail(lead: LeadData) {
  const { publicKey, serviceId, templateId, autoreplyTemplateId } = getEmailJsConfig();
  ensureTemplates(serviceId, templateId, autoreplyTemplateId);

  if (publicKey) {
    try {
      emailjs.init(publicKey);
    } catch (err) {
      console.error("EmailJS initialization failed:", err);
    }
  }

  const params = {
    full_name: lead.full_name,
    company_name: lead.company_name || "",
    work_email: lead.work_email,
    phone_number: lead.phone_number || "",
    service_interest: lead.service_interest || "",
    project_budget: lead.project_budget || "",
    project_description: lead.project_description || "",
    submission_time: lead.submission_time || new Date().toISOString(),
    page_url: lead.page_url || (typeof window !== "undefined" ? window.location.href : ""),
  } as Record<string, string>;

  // Send admin email
  const adminResult = await emailjs.send(serviceId!, templateId!, params);

  // Send autoreply to user
  const autoreplyParams = {
    user_name: lead.full_name,
    user_email: lead.work_email,
  } as Record<string, string>;
  const userResult = await emailjs.send(serviceId!, autoreplyTemplateId!, autoreplyParams);

  return { adminResult, userResult };
}

export default emailjs;
