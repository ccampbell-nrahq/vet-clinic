import { CLINIC } from "@/lib/constants";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-white py-12 pb-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Logo />
          <p className="text-center text-sm text-navy-500 md:text-right">
            © {new Date().getFullYear()} {CLINIC.name}. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
}
