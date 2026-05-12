export default function Footer() {
  return (
    <footer className="mt-auto py-6 text-center">
      <p className="text-[11px] text-white/20">
        Powered by{' '}
        <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/40 transition-colors">
          Open-Meteo
        </a>
        {' '}· Atmosphere Weather
      </p>
    </footer>
  );
}
