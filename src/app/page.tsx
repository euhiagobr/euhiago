
import { Background } from '@/components/Background';
import { Profile } from '@/components/Profile';
import { LinkButton } from '@/components/LinkButton';

export default function Home() {
  const links = [
    {
      href: "https://instagram.com/euhiagobr",
      iconName: "instagram" as const,
      label: "Instagram",
      delay: 0.3
    },
    {
      href: "https://wa.me/5551960000960",
      iconName: "whatsapp" as const,
      label: "Whatsapp ONG",
      delay: 0.4
    },
    {
      href: "mailto:hiago@desafios.ong.br",
      iconName: "mail" as const,
      label: "hiago@desafios.ong.br",
      delay: 0.5
    },
    {
      href: "mailto:hiago@hhiago.com.br",
      iconName: "mail" as const,
      label: "hiago@hhiago.com.br",
      delay: 0.6
    }
  ];

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center px-6 py-12 md:py-20">
      <Background />
      
      <div className="w-full max-w-[480px] flex flex-col items-center relative z-10">
        <Profile />
        
        <div className="w-full flex flex-col gap-4 mb-16">
          {links.map((link) => (
            <LinkButton key={link.href} {...link} />
          ))}
        </div>

        <footer className="w-full pt-8 border-t border-white/5 text-center flex flex-col items-center gap-2">
          <p className="text-white/30 text-sm font-medium">
            Feito por{' '}
            <a
              href="https://instagram.com/euhiagobr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors"
            >
              Hiago
            </a>{' '}
            ❤️
          </p>
          <p className="text-[10px] text-white/20 tracking-[0.2em] uppercase">
            © 2026
          </p>
        </footer>
      </div>
    </main>
  );
}
