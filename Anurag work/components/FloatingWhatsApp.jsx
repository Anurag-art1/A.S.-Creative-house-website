import { siteConfig } from "@/data/site";

export default function FloatingWhatsApp() {
  const prefilled = encodeURIComponent(
    "Hi A.S. Creative House, I want a free digital audit for my business."
  );
  const link = `https://wa.me/${siteConfig.whatsappNumber}?text=${prefilled}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-2xl transition hover:-translate-y-1"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
      >
        <path d="M19.05 4.94A9.77 9.77 0 0 0 12.09 2c-5.5 0-9.97 4.47-9.97 9.97 0 1.75.45 3.46 1.3 4.98L2 22l5.2-1.36a9.93 9.93 0 0 0 4.89 1.25h.01c5.5 0 9.97-4.48 9.97-9.98a9.9 9.9 0 0 0-3.02-6.97Zm-6.96 15.3h-.01a8.23 8.23 0 0 1-4.19-1.14l-.3-.18-3.08.81.82-3-.2-.31a8.22 8.22 0 0 1-1.27-4.38c0-4.56 3.7-8.26 8.27-8.26a8.2 8.2 0 0 1 5.84 2.43 8.19 8.19 0 0 1 2.42 5.83c0 4.56-3.71 8.26-8.3 8.26Zm4.53-6.18c-.25-.13-1.47-.73-1.7-.8-.22-.09-.39-.13-.55.13-.17.25-.64.8-.8.95-.14.17-.3.18-.55.05-.25-.13-1.08-.4-2.04-1.28-.76-.68-1.27-1.5-1.42-1.75-.15-.25-.02-.39.1-.52.11-.11.25-.3.38-.43.13-.16.17-.25.25-.42.08-.16.04-.3-.02-.43-.07-.13-.56-1.35-.77-1.84-.2-.49-.4-.42-.55-.43-.14-.01-.3-.01-.46-.01-.17 0-.43.06-.66.31-.22.25-.87.84-.87 2.05 0 1.2.88 2.36 1 2.52.12.17 1.72 2.62 4.18 3.67.59.25 1.05.4 1.4.51.6.19 1.14.16 1.57.1.47-.07 1.48-.6 1.69-1.18.2-.57.2-1.06.14-1.18-.07-.11-.24-.17-.49-.3Z" />
      </svg>
      WhatsApp
    </a>
  );
}
