import { useState } from 'react';
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white px-5 py-4 flex items-center justify-between">
      <a href="#home" aria-label="Meera Verma Studio home" className="font-extrabold text-ink">
        MEERA VERMA STUDIO
      </a>
      <button
        type="button"
        className="text-ink md:hidden"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="main-navigation"
      >
        Menu
      </button>
      <nav
        id="main-navigation"
        aria-label="Primary"
        className={`${open ? 'block' : 'hidden'} md:block`}
      >
        <a href="#approach" className="ml-4">
          What we do
        </a>
        <a href="#contact" className="ml-4">
          Contact
        </a>
      </nav>
    </header>
  );
}
