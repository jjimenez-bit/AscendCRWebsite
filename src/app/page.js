'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Hero } from '@/components/sections/Hero';
import { BeginnersGuide } from '@/components/sections/BeginnersGuide';
import { Locations } from '@/components/sections/Locations';
import { Community } from '@/components/sections/Community';
import { Pricing } from '@/components/sections/Pricing';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  const handleOpenSignUp = () => setIsSignUpOpen(true);
  const handleCloseSignUp = () => setIsSignUpOpen(false);

  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <Navbar onOpenSignUp={handleOpenSignUp} />
      
      <Hero onOpenSignUp={handleOpenSignUp} />
      <BeginnersGuide />
      <Locations />
      <Community />
      <Pricing onOpenSignUp={handleOpenSignUp} />
      <Contact />
      <Footer />

      {/* Global Sign Up Modal */}
      <Modal isOpen={isSignUpOpen} onClose={handleCloseSignUp} title="Empieza a Escalar">
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Form submitted to Supabase (Mocked)'); handleCloseSignUp(); }}>
          <p className="text-sm text-[var(--color-muted)] mb-4">
            Déjanos tus datos y te contactaremos para tu primera clase de orientación.
          </p>
          <Input label="Nombre Completo" placeholder="Ej. Juan Pérez" required />
          <Input label="Correo Electrónico" type="email" placeholder="juan@ejemplo.com" required />
          <Input label="Teléfono" type="tel" placeholder="8888-8888" />
          
          <div className="pt-4 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={handleCloseSignUp}>Cancelar</Button>
            <Button type="submit">Enviar Solicitud</Button>
          </div>
        </form>
      </Modal>
    </main>
  );
}
