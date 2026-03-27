import React from 'react';

const Profile = () => {
  return (
    <div className="space-y-10">
      {/* Profile Hero Section */}
      <section className="relative flex flex-col md:flex-row gap-8 items-end md:items-center">
        <div className="relative">
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-lg overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-500 shadow-2xl">
            <img 
              alt="Main Profile" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdU18bv53TDtAPTn9VhOYTihN0yPIJQQT3xDdJGKz1aeGuUrKjwVA6aicPogu1o3G2if-1CijYPKvhcqh_ThykBSyp2rSrorA7baiDivTnq4_Zhx_qN6TtfewxGVnN4w-Sh9Guifzt3u0FpXwY3WqHG4QhtOQSV7OF_vePRMyY7g4QeK9hvBVu7Ynu8bskR9rWbOAWW1bkQbKLKAFE9Va8XQ4fSO2AQ_db_od--wpxSPcO9AvUQO6ORuOQ_7w7z_gsuVe73ufMzkaj" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-primary to-primary-dim p-3 rounded-full shadow-lg">
            <span className="material-symbols-outlined text-white text-3xl fill-1">verified</span>
          </div>
        </div>
        <div className="flex-1 space-y-2">
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-on-background">Julian Thorne</h1>
          <div className="flex flex-wrap gap-3 items-center opacity-80">
            <Badge text="Academy of Arts" />
            <Badge text="Batch 2024" />
            <Badge text="House of Ravens" color="bg-secondary-container text-on-secondary-container" />
          </div>
        </div>
      </section>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-2 bg-surface-container p-8 rounded-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-9xl">auto_awesome</span>
          </div>
          <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Current Status</p>
          <h3 className="font-headline text-5xl font-black mb-4">Level 42</h3>
          <div className="w-full bg-surface-variant h-3 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-tertiary to-tertiary-dim h-full w-[78%]" style={{ boxShadow: '0 0 15px rgba(97, 194, 255, 0.4)' }}></div>
          </div>
          <p className="mt-4 text-sm text-on-surface-variant font-medium">2,450 / 3,000 XP to next rank</p>
        </div>

        <StatCard 
          icon="local_fire_department" 
          value="18" 
          label="Days of contribution" 
          title="Active Streak" 
          accent="border-secondary" 
          iconColor="text-secondary" 
        />
        
        <StatCard 
          icon="military_tech" 
          value="#124" 
          label="Top 2% of contributors" 
          title="Global Rank" 
          iconColor="text-primary" 
        />
      </div>

      {/* Skills & Standings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-10">
          <section>
            <h4 className="font-headline text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">psychology</span> Mastery
            </h4>
            <div className="flex flex-wrap gap-2">
              {["Visual Narratives", "Editorial Design", "Typography", "Creative Direction", "Motion Theory"].map(skill => (
                <span key={skill} className="bg-surface-container-highest px-4 py-2 rounded-full text-sm font-medium hover:bg-primary hover:text-on-primary transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-low p-6 rounded-lg border-t-2 border-secondary shadow-lg">
            <h4 className="font-headline text-xl font-bold mb-4">House Standings</h4>
            <div className="space-y-6">
              <HouseRow name="Ravens (You)" points="14,200 pts" progress={100} color="bg-secondary" />
              <HouseRow name="Lions" points="12,850 pts" progress={85} color="bg-outline" opacity="opacity-50" />
              <HouseRow name="Wolves" points="9,100 pts" progress={60} color="bg-outline" opacity="opacity-50" />
            </div>
          </section>
        </div>

        <div className="lg:col-span-2 space-y-10">
          <section>
            <div className="flex justify-between items-end mb-8">
              <h4 className="font-headline text-2xl font-bold">Recent Contributions</h4>
              <button className="text-sm font-bold text-primary hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ContributionCard 
                title="Digital Skeuomorphism in 2024" 
                desc="Exploring the revival of tactile interfaces in premium hardware design ecosystems." 
                type="Flow" 
                accent="tertiary" 
                icon="insights"
                stats={{ likes: 124, chat: 18 }}
              />
              <ContributionCard 
                title="Component Library Audit" 
                desc="Standardized 42 core components for the Vitality Design System architecture." 
                type="Task" 
                accent="secondary" 
                icon="task_alt"
                completed
                time="2 days ago"
              />
            </div>
          </section>

          <section>
            <h4 className="font-headline text-2xl font-bold mb-6">Unlocked Badges</h4>
            <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
              <BadgeItem icon="star" label="First Mover" gradient="from-yellow-500 to-amber-200" shadow="shadow-yellow-500/20" />
              <BadgeItem icon="auto_stories" label="Librarian" gradient="from-purple-500 to-indigo-300" shadow="shadow-indigo-500/20" />
              <BadgeItem icon="bolt" label="Speedster" gradient="from-cyan-500 to-blue-200" shadow="shadow-cyan-500/20" />
              <BadgeItem icon="lock" label="Master" locked />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const Badge = ({ text, color = "bg-surface-container-high" }) => (
  <span className={`${color} px-4 py-1 rounded-full text-sm font-semibold tracking-wide uppercase`}>
    {text}
  </span>
);

const StatCard = ({ icon, value, label, title, accent = "", iconColor = "" }) => (
  <div className={`bg-surface-container-high p-8 rounded-lg flex flex-col justify-between shadow-xl ${accent}`}>
    <div>
      <span className={`material-symbols-outlined ${iconColor} text-4xl mb-4 fill-1`}>{icon}</span>
      <p className="text-sm font-bold opacity-60 uppercase tracking-widest">{title}</p>
    </div>
    <div>
      <h3 className="font-headline text-6xl font-black">{value}</h3>
      <p className="text-sm font-medium">{label}</p>
    </div>
  </div>
);

const HouseRow = ({ name, points, progress, color, opacity = "" }) => (
  <div className={`space-y-2 ${opacity}`}>
    <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
      <span>{name}</span>
      <span>{points}</span>
    </div>
    <div className="h-2 bg-surface-variant rounded-full overflow-hidden">
      <div className={`h-full ${color}`} style={{ width: `${progress}%` }}></div>
    </div>
  </div>
);

const ContributionCard = ({ title, desc, type, accent, icon, stats, completed, time }) => (
  <div className="bg-surface-container-high p-6 rounded-lg group hover:bg-surface-bright transition-all cursor-pointer border border-outline-variant/10 shadow-lg">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-surface-variant rounded-lg">
        <span className={`material-symbols-outlined text-${accent}`}>{icon}</span>
      </div>
      <span className={`text-[10px] font-black uppercase text-${accent} tracking-tighter bg-${accent}/10 px-2 py-1 rounded`}>{type}</span>
    </div>
    <h5 className={`font-headline text-lg font-bold group-hover:text-${accent} transition-colors`}>{title}</h5>
    <p className="text-sm text-on-surface-variant mt-2 line-clamp-2">{desc}</p>
    <div className="mt-6 flex items-center gap-4 text-xs font-bold opacity-60">
      {stats && (
        <>
          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">favorite</span> {stats.likes}</span>
          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">forum</span> {stats.chat}</span>
        </>
      )}
      {completed && <span className="text-secondary-dim flex items-center gap-1">Completed</span>}
      {time && <span>{time}</span>}
    </div>
  </div>
);

const BadgeItem = ({ icon, label, gradient, shadow, locked }) => (
  <div className={`flex-shrink-0 w-24 flex flex-col items-center text-center space-y-2 ${locked ? 'opacity-30' : ''}`}>
    <div className={`w-16 h-16 rounded-full ${locked ? 'bg-surface-container-highest border-2 border-dashed border-outline-variant' : `bg-gradient-to-tr ${gradient} ${shadow}`} flex items-center justify-center shadow-lg`}>
      <span className={`material-symbols-outlined ${locked ? 'text-3xl' : 'text-surface text-3xl fill-1'}`}>{icon}</span>
    </div>
    <span className="text-[10px] font-bold uppercase tracking-tight">{label}</span>
  </div>
);

export default Profile;
