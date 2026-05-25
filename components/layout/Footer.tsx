import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, InstagramIcon, WhatsappIcon } from "@/components/ui/BrandIcons";

const importantLinks = [
  "SOBRE NÃ“S",
  "SUPORTE & CONTACTOS",
  "RASTREAR PEDIDO",
  "POLITICA DE PROTEÃ‡ÃƒO E EXCLUSÃƒO DE DADOS",
  "FAQâ€™s"
];

const legalLinks = [
  "POLÃTICA DE PRIVACIDADE",
  "POLÃTICA DE REEMBOLSO E DEVOLUÃ‡Ã•ES",
  "TERMOS & CONDIÃ‡Ã•ES"
];

const affiliateLinks = [
  "TORNE-SE AFILIADO!",
  "REVENDEDORES",
  "TORNE-SE REVENDEDOR",
  "SOLICITAR PRODUTOS",
  "JÃ Ã‰ REVENDEOR? CONTE SUA HISTÃ“RIA!"
];

export function Footer() {
  return (
    <footer id="footer" className="bg-brand-wine pb-24 text-white md:pb-0">
      <div className="border-b border-white/10 py-10">
        <div className="container-shell grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="relative mb-5 pb-2 text-sm font-semibold uppercase after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-14 after:bg-brand-pink">
              DISPONÃVEL 24/7
            </h3>
            <ul className="space-y-3 text-sm uppercase text-[#bdbdbd]">
              <li>
                <Link href="tel:+244946718952" className="transition hover:text-brand-hover">
                  +244 946 718 952
                </Link>
              </li>
              <li>KILAMBA, CENTRALIDADE KK 5000, BLOCO C</li>
              <li>
                <Link href="mailto:contato@bernokuleka.com" className="transition hover:text-brand-hover">
                  contato@bernokuleka.com
                </Link>
              </li>
              <li className="flex flex-wrap gap-3 pt-2">
                <SocialIcon href="#" label="Facebook"><FacebookIcon /></SocialIcon>
                <SocialIcon href="#" label="Instagram"><InstagramIcon /></SocialIcon>
                <SocialIcon href="#" label="Whatsapp"><WhatsappIcon /></SocialIcon>
              </li>
            </ul>
          </div>

          <FooterLinkGroup title="LINKs IMPORTANTES" links={importantLinks} />
          <FooterLinkGroup title="LEGALIDADE" links={legalLinks} />
          <FooterLinkGroup title="AFILIADOS" links={affiliateLinks} />
        </div>
      </div>

      <div className="container-shell py-7 text-center">
        <Image src="/assets/images/payment.png" alt="MÃ©todos de pagamento" width={335} height={25} className="mx-auto mb-4 opacity-90" />
        <p className="text-sm uppercase text-[#bdbdbd]">
          COPYRIGHT Â© 2026 BERN OKULEKA. CRIADO E DESENVOLVIDO PELA: AVENATEC LDA
        </p>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className="grid size-10 place-items-center rounded-md bg-white/5 text-[#bdbdbd] transition hover:bg-brand-hover hover:text-white"
    >
      {children}
    </Link>
  );
}

function FooterLinkGroup({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="relative mb-5 pb-2 text-sm font-semibold uppercase after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-14 after:bg-brand-pink">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link}>
            <Link href="#" className="text-sm uppercase text-[#bdbdbd] transition hover:text-brand-hover">
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
