import { portfolioData } from '../data/portfolioData';
import type { ContactSubmissionDto, PortfolioViewModel } from '../types/portfolio';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function getPortfolioViewModel(): Promise<PortfolioViewModel> {
  return portfolioData;
}

export interface ContactSubmitResult {
  accepted: boolean;
  message: string;
  mailtoFallbackUrl?: string;
}

function buildMailtoFallback(payload: ContactSubmissionDto): string {
  const subject = encodeURIComponent(
    `Portfolio Inquiry from ${payload.name.trim() || 'Visitor'}`
  );
  const body = encodeURIComponent(
    `Name: ${payload.name.trim()}\nEmail: ${payload.email.trim()}\n\n${payload.message.trim()}`
  );
  return `mailto:${portfolioData.profile.email}?subject=${subject}&body=${body}`;
}

export async function submitContactInquiry(
  payload: ContactSubmissionDto,
  botcheck = false
): Promise<ContactSubmitResult> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();

  if (!name || !email || !message) {
    return {
      accepted: false,
      message: 'Please fill in your name, email address, and message.',
    };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return {
      accepted: false,
      message: 'Please enter a valid email address.',
    };
  }

  if (botcheck) {
    return {
      accepted: true,
      message: 'Message received.',
    };
  }

  const accessKey =
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    portfolioData.profile.web3FormsAccessKey;

  if (!accessKey) {
    return {
      accepted: false,
      message: 'Email form key is not configured. Use the direct email button below.',
      mailtoFallbackUrl: buildMailtoFallback(payload),
    };
  }

  try {
    const formData = new FormData();
    formData.append('access_key', accessKey);
    formData.append('subject', `New message from ${name} — Joseph Botros Portfolio`);
    formData.append('from_name', 'Joseph Botros Portfolio');
    formData.append('name', name);
    formData.append('email', email);
    formData.append('replyto', email);
    formData.append('message', message);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
      },
    });

    const data = (await response.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
    };

    if (response.ok && data.success !== false) {
      return {
        accepted: true,
        message: 'Message sent directly to Joseph’s email. He will reply soon.',
      };
    }

    return {
      accepted: false,
      message: data.message || 'Could not send message right now. Please try again.',
      mailtoFallbackUrl: buildMailtoFallback(payload),
    };
  } catch {
    return {
      accepted: false,
      message: 'Connection failed. Check your internet or send directly via email.',
      mailtoFallbackUrl: buildMailtoFallback(payload),
    };
  }
}
