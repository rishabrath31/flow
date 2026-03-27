import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const nextStep = () => setStep(step + 1);

  return (
    <div className="min-h-[80vh] flex flex-col pt-4 pb-8 relative">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.section 
            key="login"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col h-full"
          >
            <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[40%] bg-primary/10 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[-5%] right-[-5%] w-[50%] h-[30%] bg-secondary/10 blur-[100px] rounded-full"></div>
            
            <header className="mb-12 relative z-10">
              <h1 className="font-headline font-extrabold text-5xl tracking-tighter text-on-surface mb-2">Welcome</h1>
              <p className="text-on-surface-variant text-lg font-medium leading-relaxed max-w-[240px]">Do things together</p>
            </header>

            <div className="flex-grow space-y-8 relative z-10">
              <div className="space-y-4">
                <div className="group">
                  <label className="block text-xs font-semibold uppercase tracking-widest text-outline mb-2 ml-1">Identity Access</label>
                  <div className="relative">
                    <input 
                      className="w-full bg-surface-container-lowest border-none rounded-2xl py-5 px-6 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all outline-none shadow-inner" 
                      placeholder="Mobile or Email" 
                      type="text"
                    />
                    <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-primary">alternate_email</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-low p-6 rounded-lg relative overflow-hidden ring-1 ring-white/5 shadow-xl">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="material-symbols-outlined text-6xl">hub</span>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">By continuing, you agree to enter our exclusive ecosystem of verified alumni and peers.</p>
                <button 
                  onClick={nextStep}
                  className="w-full bg-gradient-to-br from-primary to-primary-dim text-on-primary font-bold py-5 rounded-full shadow-[0_8px_32px_rgba(100,94,251,0.3)] hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Continue
                </button>
              </div>
            </div>
          </motion.section>
        )}

        {step === 2 && (
          <motion.section 
            key="identity"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col h-full bg-surface-container-low p-6 rounded-3xl"
          >
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-1 flex-grow bg-primary rounded-full"></div>
                <div className="h-1 flex-grow bg-outline-variant rounded-full opacity-30"></div>
                <div className="h-1 flex-grow bg-outline-variant rounded-full opacity-30"></div>
              </div>
              <h2 className="font-headline font-bold text-3xl tracking-tight text-on-surface">Your Legacy</h2>
              <p className="text-on-surface-variant text-sm mt-1">Define your place in the collective.</p>
            </div>

            <div className="space-y-8 overflow-y-auto no-scrollbar pb-6">
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-primary">Find your Institution</label>
                <div className="relative">
                  <input className="w-full bg-surface-container border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-secondary/20 transition-all outline-none" placeholder="Search for School..." type="text"/>
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-primary">Select Batch</label>
                <div className="flex flex-wrap gap-2">
                  <span className="px-5 py-2 rounded-full bg-secondary text-on-secondary text-sm font-bold shadow-lg shadow-secondary/20">2024</span>
                  <span className="px-5 py-2 rounded-full bg-surface-container-highest text-on-surface-variant text-sm font-medium hover:bg-surface-bright transition-colors cursor-pointer">2023</span>
                  <span className="px-5 py-2 rounded-full bg-surface-container-highest text-on-surface-variant text-sm font-medium hover:bg-surface-bright transition-colors cursor-pointer">2022</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-primary">Assign House</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface-container rounded-lg p-5 border-l-4 border-tertiary flex flex-col justify-between aspect-square hover:bg-surface-container-high transition-all cursor-pointer">
                    <span className="material-symbols-outlined text-tertiary text-3xl">shield</span>
                    <div className="font-headline font-bold text-xl">Phoenix</div>
                  </div>
                  <div className="bg-surface-container-high rounded-lg p-5 mt-4 flex flex-col justify-between aspect-square hover:bg-surface-bright transition-all cursor-pointer">
                    <span className="material-symbols-outlined text-primary text-3xl">bolt</span>
                    <div className="font-headline font-bold text-xl">Titan</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6">
              <button 
                onClick={nextStep}
                className="w-full bg-surface-bright text-on-surface font-bold py-4 rounded-full hover:bg-white/10 transition-colors shadow-lg"
              >
                Save Identity
              </button>
            </div>
          </motion.section>
        )}

        {step === 3 && (
          <motion.section 
            key="verification"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col h-full items-center justify-center text-center px-4"
          >
            <div className="w-full max-w-sm bg-surface-variant/60 backdrop-blur-xl rounded-2xl p-10 relative overflow-hidden shadow-2xl border border-white/5">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-tertiary/20 blur-3xl rounded-full"></div>
              <div className="relative z-10 space-y-8">
                <div className="relative inline-block">
                  <div className="w-24 h-24 rounded-full bg-surface-container-highest flex items-center justify-center mx-auto mb-2 border-2 border-outline-variant/20 overflow-hidden shadow-xl">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnpVICfIPHQ2gWZA3bMGrGsHNEs3RzHCfm4yZi789TKxO0d8_O4eBplCRkOtvGnJXwfA3NFZQGRP_gyn1-O0Zgh3qrdLzzGiL5yqWAAm8klDJPNOY6vh30s0QpbppWAWdFdnXJgEkBBkwNpNaHgfVTbr1m2z55S5uu5J4gZUZJ3rdtV11wUndZiMF1Hcf5pileHA8j1suDpO4NKANtXY5Wp2VfyiMmy3MAOjzw9ZBGDZshnDlI-AiILL_dyF8wWGXXVdpT7CAFRx5p" alt="User" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-secondary w-8 h-8 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    <span className="material-symbols-outlined text-white text-lg fill-1">verified</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-secondary">Status</h3>
                  <div className="font-headline text-3xl font-extrabold tracking-tight">Pending verification</div>
                  <p className="text-on-surface-variant text-sm px-4">Waiting for your batchmates to confirm you</p>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-xs font-bold text-on-surface-variant">2/3 Peers confirmed</span>
                    <span className="font-headline font-extrabold text-tertiary">66%</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-gradient-to-r from-tertiary to-primary w-[66%] rounded-full shadow-[0_0_12px_rgba(97,194,255,0.3)]"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 w-full space-y-4 max-w-sm">
              <button 
                onClick={() => navigate('/')}
                className="w-full bg-gradient-to-br from-primary to-primary-dim text-on-primary font-bold py-5 rounded-full flex items-center justify-center gap-3 shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined">send</span>
                Send reminder
              </button>
              <button className="w-full text-outline font-semibold py-2 text-sm hover:text-on-surface transition-colors cursor-pointer">
                Add more peers
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Onboarding;
