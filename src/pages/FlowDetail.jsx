import React from 'react';

const FlowDetail = () => {
  return (
    <div className="space-y-12">
      {/* Flow Header Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-secondary font-medium tracking-wide uppercase text-xs">
            <span className="material-symbols-outlined text-sm fill-1">stars</span>
            Active Production Flow
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tight leading-none text-on-surface">
            Quarterly <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dim">
              Brand Archive
            </span>
          </h1>
          <div className="flex items-center gap-6 pt-2">
            <div className="flex -space-x-3">
              <Avatar src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHdON4uiNbowlU-_fA3K5iQzymqhZ4vPaPYCxCVGeGDFArow-fTE7wIRJrHF2e2CmwB8itfe2c7yFIOZO3eSxjFirZS57GCbEr6jirZxdpK5o0qWZzlIvPKS1BXEveLeY8DiOAYcjT_Gv_OE-DVfb_yEBswsWdIxKcPUCCgbwblcOtyhn5dj-Mg8eu4OFD-7hQGIlGEd0uU5M66wJXC6D7RK3WPRzRbaNfGjJbVAnICcDGgLD_mVjkBJXZ9jij9hffTk-acwWXqtZ2" />
              <Avatar src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwpI1aHtVkMWiSTudnzIfN2PN2BWjdG1dDBEvgSmEyeDlHFr6ReWOJArq0ufQENX6kRO-6tbnrUsMwmlPzp7uIdE5m-3bSMZ6lu3AZR3Fg61GKSGSbBi7trh7FjKtR7Tg5wSZlPTrv6vfxWp0fQ4QcHdEkN3GWWIF8UaXcNw3DdwFMplr6TKdXZdeGAwN5i5EJAU2TbUhyhB13VkYm0DFCcjjwakV7Pqtp562RjcP8JeltA0Gkpl0Af7CsMw93tvxS7BhTCtI_G1eY" />
              <Avatar src="https://lh3.googleusercontent.com/aida-public/AB6AXuBES9uj_cIhBnC3ZuLg6EtYGKojl5VctlA-zcPSWE0Jk959iERoVwojTBlG84SH14Pral2tG5778MurkOOBOuIGEp9QhHEb9Bq3cKQl-a6ITY_NJSnZNdqBBKv0hOaorMd3n9XvWdC1tCL1uhlXYK9O34AJNewjlzNbIO6w5oEQIGdXqHtdrdmN7iNbj2BdH9JJ3MwsscuUJW96Te9H-uae9qYQ_--T9HfM-sBYVuJsJ3RDk0GU1rla5635K_OiT1xjo_MtR_5S9aTS" />
              <div className="w-10 h-10 rounded-full bg-surface-container-high border-2 border-surface-dim flex items-center justify-center text-xs font-bold text-primary">+12</div>
            </div>
            <div className="h-8 w-px bg-outline-variant/30"></div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-on-surface-variant mb-1 font-bold">Progress</div>
              <div className="flex items-center gap-3">
                <div className="w-32 h-1.5 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary w-[68%]" style={{ boxShadow: '0 0 10px rgba(97, 194, 255, 0.4)' }}></div>
                </div>
                <span className="text-sm font-bold text-tertiary">68%</span>
              </div>
            </div>
          </div>
        </div>
        <button className="bg-gradient-to-br from-primary to-primary-dim text-on-primary-container px-8 py-4 rounded-full font-bold flex items-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform">
          <span className="material-symbols-outlined">bolt</span>
          Accelerate Flow
        </button>
      </section>

      {/* Main Content Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column: Tasks */}
        <div className="md:col-span-8 bg-surface-container rounded-3xl p-8 shadow-xl border border-white/5">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-headline text-2xl font-bold">Priority Tasks</h2>
            <button className="p-2 rounded-full bg-surface-container-high text-primary hover:bg-primary hover:text-on-primary transition-all">
              <span className="material-symbols-outlined">add</span>
            </button>
          </div>
          <div className="space-y-4">
            <TaskItem 
              title="Finalize color grading for intro sequence" 
              assignee="Sarah M." 
              priority="High" 
              checked 
            />
            <TaskItem 
              title="Review archival footage from 1994" 
              assignee="Unassigned" 
              priority="Low" 
            />
            <TaskItem 
              title="Synthesize team feedback from last sprint" 
              assignee="Rahul K." 
              priority="Medium" 
            />
          </div>
        </div>

        {/* Right Column: Sidebar */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container rounded-3xl p-6 relative overflow-hidden group shadow-xl border border-white/5">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-secondary opacity-10 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-bold text-lg">Creative Notes</h3>
              <span className="material-symbols-outlined text-secondary">sticky_note_2</span>
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-surface-container-high border-l-4 border-secondary shadow-md">
                <p className="text-sm italic leading-relaxed text-on-surface">"The transition between the film grain and high-def should feel like a memory fading in."</p>
                <p className="text-[10px] mt-2 font-bold text-on-surface-variant uppercase tracking-widest">— Director's Cut</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-high shadow-md">
                <p className="text-sm font-medium">Remember to check licensing for the jazz soundtrack before Tuesday.</p>
              </div>
            </div>
            <button className="w-full mt-4 py-3 rounded-xl border border-outline-variant/30 text-xs font-bold uppercase tracking-widest hover:bg-surface-container-highest transition-colors">
              + Add Note
            </button>
          </div>

          <div className="bg-surface-container rounded-3xl p-6 shadow-xl border border-white/5">
            <h3 className="font-bold text-lg mb-4">Current Poll</h3>
            <div className="p-5 rounded-2xl bg-surface-container-low border border-white/5">
              <p className="text-sm font-semibold mb-4 text-on-surface">Preferred Aspect Ratio for Social Teaser?</p>
              <div className="space-y-3">
                <PollOption label="9:16 Vertical" percentage={74} selected />
                <PollOption label="4:5 Portrait" percentage={26} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flow Assist Section */}
      <section className="mb-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-tertiary to-tertiary-dim flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-sm fill-1">psychology</span>
          </div>
          <h2 className="font-headline text-2xl font-bold">Flow Assist</h2>
          <span className="text-xs font-medium text-on-surface-variant ml-2 px-2 py-0.5 rounded bg-surface-container-high">BETA</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AssistCard text="Ask Rahul for feedback" sub="Stuck on a task?" action="CHAT NOW" accent="primary" />
          <AssistCard text="View notes from previous batch" sub="Need context?" action="OPEN ARCHIVE" accent="secondary" />
          <AssistCard text="Create poll to align the team" sub="Decision paralysis?" action="START POLL" accent="tertiary" />
          <AssistCard text="Book hotel for next week's shoot" sub="Logistics?" action="EXPENSE TOOL" accent="outline" />
        </div>
      </section>
    </div>
  );
};

const Avatar = ({ src }) => (
  <img className="w-10 h-10 rounded-full border-2 border-surface-dim object-cover" src={src} alt="avatar" />
);

const TaskItem = ({ title, assignee, priority, checked }) => (
  <div className="group flex items-center justify-between p-5 bg-surface-container-low rounded-2xl hover:bg-surface-container-high transition-all shadow-md">
    <div className="flex items-center gap-4">
      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all cursor-pointer ${checked ? 'border-primary bg-primary' : 'border-outline-variant group-hover:border-primary'}`}>
        {checked && <span className="material-symbols-outlined text-sm text-on-primary font-bold">check</span>}
      </div>
      <div>
        <p className={`font-semibold text-on-surface ${checked ? 'opacity-60 line-through' : ''}`}>{title}</p>
        <p className="text-xs text-on-surface-variant">Assigned to {assignee}</p>
      </div>
    </div>
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
      priority === 'High' ? 'bg-error-container/20 text-error' : 
      priority === 'Medium' ? 'bg-tertiary-container/20 text-tertiary' : 
      'bg-surface-variant text-on-surface-variant'
    }`}>
      {priority}
    </span>
  </div>
);

const PollOption = ({ label, percentage, selected }) => (
  <div className="relative h-12 w-full bg-surface-container rounded-xl overflow-hidden flex items-center px-4 cursor-pointer hover:bg-surface-container-high transition-colors ring-1 ring-white/5 shadow-inner">
    <div className={`absolute inset-0 bg-primary/20 transition-all duration-1000`} style={{ width: `${percentage}%` }}></div>
    <span className="relative text-xs font-bold z-10">{label}</span>
    <span className={`relative ml-auto text-xs font-bold z-10 ${selected ? 'text-primary' : 'text-on-surface-variant'}`}>{percentage}%</span>
  </div>
);

const AssistCard = ({ text, sub, action, accent }) => (
  <div className={`glass-panel p-6 rounded-2xl border-l-4 border-${accent}/40 hover:translate-y-[-4px] transition-all cursor-pointer shadow-lg`}>
    <p className="text-on-surface-variant text-xs mb-2 opacity-70">{sub}</p>
    <p className="font-bold text-on-surface leading-snug">{text}</p>
    <div className={`mt-4 flex items-center text-[10px] font-bold text-${accent} gap-1 uppercase tracking-widest`}>
      {action} <span className="material-symbols-outlined text-xs">arrow_forward</span>
    </div>
  </div>
);

export default FlowDetail;
