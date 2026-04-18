import { BRAND } from "@/lib/data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div>
          © 2026 {BRAND.name} · Todos los derechos reservados
        </div>
        <div>
          Aviso de privacidad · Términos · {BRAND.instagram}
        </div>
      </div>
    </footer>
  );
}
