import { Container } from "@/components/ui/container";
import { CutDivider } from "@/components/ui/cut-divider";
import { business } from "@/config/business";

export function SiteFooter() {
  return (
    <footer className="mt-section">
      <CutDivider />
      <Container className="py-8 text-muted">
        <p>
          {business.name}, {business.city}
        </p>
        <p className="mt-1">Propuesta de diseño, sitio no oficial</p>
      </Container>
    </footer>
  );
}
