import { business } from "@/config/business";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-800">
      <div className="mx-auto max-w-3xl px-4 py-6 text-sm text-neutral-400">
        <p>
          {business.name}, {business.city}
        </p>
        <p className="mt-1">Propuesta de diseño, sitio no oficial</p>
      </div>
    </footer>
  );
}
