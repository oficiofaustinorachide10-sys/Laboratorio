import React from 'react';
import { ArrowRight, Cloud, LogIn } from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext';
import { ScientificImage } from './ScientificImage';

interface WelcomeScreenProps {
  onEnterLab: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnterLab }) => {
  const { user, signInWithGoogle, authError } = useFirebase();

  return (
    <div className="min-h-screen bg-[#060E1C] text-slate-100 flex flex-col justify-between relative overflow-hidden">
      {/* Subtle deep laboratory gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#060E1C] via-[#0B1C34] to-[#060E1C] pointer-events-none" />

      <main className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Welcome Editorial Column */}
            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-4">
                <p className="text-xs font-mono tracking-wider text-cyan-300">
                  Plataforma Científica Interactiva · Anatomia 4D · Firebase Cloud
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
                  Bem vindo ao Laboratório linguistico
                </h1>
                <p className="text-lg sm:text-xl text-cyan-200 font-medium">
                  Da mente à palavra: a ciência por detrás da linguagem humana.
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  Observe em realismo anatómico os ossos cranianos e cervicais, vasos sanguíneos,
                  artérias, veias, redes cerebrais e o aparelho fonador em acção 4D. Retire cada
                  estrutura do lugar, rode em todos os ângulos e registe as suas experiências
                  directamente na nuvem Firebase.
                </p>
              </div>

              {/* Author Attribution */}
              <div className="pt-2 border-t border-slate-800 max-w-md">
                <p className="text-base sm:text-lg font-display font-semibold text-white">
                  por: Ofício Rachide
                </p>
              </div>

              {/* Primary Entry CTA + Cloud Sync */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onEnterLab}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-bold text-sm tracking-wide transition-colors whitespace-nowrap shrink-0"
                >
                  Entrar no laboratório
                  <ArrowRight className="w-4 h-4" />
                </button>

                {user ? (
                  <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-cyan-200">
                    <Cloud className="w-4 h-4 text-cyan-400" />
                    <span>Firebase ligado: {user.displayName || user.email}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={signInWithGoogle}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-700 hover:border-cyan-400 bg-slate-900/80 text-slate-100 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <LogIn className="w-4 h-4 text-cyan-400" />
                    Ligar conta Google (Firebase Cloud)
                  </button>
                )}
              </div>

              {authError && (
                <p className="text-xs text-rose-300 bg-rose-950/50 border border-rose-800 rounded-lg px-3 py-2 max-w-md">
                  {authError}
                </p>
              )}
            </div>

            {/* Right Hyper-Realistic Anatomical Hero Plate */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-2xl">
                <ScientificImage
                  src="src/assets/images/welcome_lab_realism_1796893703002.jpg"
                  alt="Visualização anatómica hiper-realista do cérebro, ossos cranianos e cervicais, artérias carótidas, veias jugulares e laringe"
                  className="w-full h-auto aspect-[16/10] object-cover"
                  fallbackTitle="Anatomia Realista da Linguagem Humana"
                />
                <div className="bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-5">
                  <div className="text-xs font-mono text-cyan-300">
                    Sistemas Integrados · Cérebro · Crânio &amp; Vértebras · Circulação Sanguínea · Laringe
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Representação anatómica detalhada de tecidos corticais, vascularização arterial
                    e venosa, ossos e aparelho fonador.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
