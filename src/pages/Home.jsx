import React from 'react';

const Home = () => {
  return (
    <div className="space-y-10">
      {/* Greeting & Quick Actions */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-outline font-medium tracking-wide">HELLO, ALEX</p>
          <h1 className="text-4xl font-headline font-extrabold tracking-tighter leading-none">
            What do you want to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              do today?
            </span>
          </h1>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar">
          <button className="flex-none flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-br from-primary to-primary-dim text-on-primary font-bold shadow-lg shadow-primary/10 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-lg">add</span>
            <span>Post</span>
          </button>
          <button className="flex-none flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-high text-on-surface font-bold hover:bg-surface-bright active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-lg">rebase_edit</span>
            <span>Flow</span>
          </button>
          <button className="flex-none flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-high text-on-surface font-bold hover:bg-surface-bright active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-lg">quiz</span>
            <span>Ask</span>
          </button>
        </div>
      </section>

      {/* Quick Updates (Stories) */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="font-headline text-xl font-bold">Quick Updates</h2>
          <span className="text-xs font-bold text-secondary uppercase tracking-widest">24H EPHEMERAL</span>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4">
          {/* My Story */}
          <div className="flex-none w-20 flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-full p-0.5 border-2 border-dashed border-outline-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-outline">add</span>
            </div>
            <span className="text-[10px] font-bold text-outline">You</span>
          </div>
          {/* Others Stories */}
          <StoryItem 
            name="Sarah_K" 
            borderColor="border-secondary" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOCL-hVmUBYILZdMrGCMHLetfPKEujSxy6WfEVq56ZKoG9jrQL0PMAUYnazS9waAv8YpWW4xwV6eLzsPqPHojDUivcim2W5fY7n5H0Pj4pW9uX8_J2wvVAzxZzFBcfK1GpNt7fH0ufXGOVrBcMh5Jq0AwlRxQZ5_ofEpXxqgFW1qBNedV9ksIPCn4Y11VwFz7Hj1qflt7tRGhKuL8fmIy2bZSb49OzUEeY6O3Q5lON8r3IdJqdHWcZ9T77TCH09zfca-XRA6YWnQK6" 
          />
          <StoryItem 
            name="Marcus.V" 
            borderColor="border-primary" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNwYP08uc0qkfU41lCNmUfI0XoSJHd4ywCyjrzQ8Wfr9XqjfKP1wycaq8vQUN99Jkqq-zuUBq6939AY5fbg4a_Tx7UborwqAbVAODbYZLNjlcyjNrJgdZUeVmliKRMs2vp_OooCb1fg4zhZ7ONZvJdQ5sEk1-fXWjOTSRXn5-QiVLbMVOAKFumdXQVvStOU6VWhnQGTRhUnx9hZDU5MjZWqbZVHZgjIJSDx316_8vCok81EpJxUbuwhEdQ4MXiYX8oT-3ibmJeJygD" 
          />
          <StoryItem 
            name="Devin_W" 
            borderColor="border-secondary" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoQaDsvn9Hfy2IueAkLFPSvTLmo9JOwKfVZ4EYa1GT2r0Nu810_0QyrnKbzmRwOgZlkRnHvqWIXH78NXboeiS6CWaMdSzHAHGpqwCxrCirKFa0UsvGX9pbny_DpdBTHg19a5QRT32Iz0hsw8h7yZJSaoorenwqJKTV-13bPaWF6KybAFEArXtHBxAsqjvtDhHzz0BMJoK4RxEByv2iKS-nop-2b-gdaAu7y23zVAxjUZWGyPf_ugKrUlKpdydQ1slWEAJPzhyg-LHo" 
          />
        </div>
      </section>

      {/* Active Flows */}
      <section className="space-y-4">
        <h2 className="font-headline text-xl font-bold">Active Flows</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FlowCard 
            title="SAT Intensive Prep" 
            accent="border-primary" 
            textColor="text-primary" 
            bg="bg-primary"
            progress={65} 
            remaining="12 DAYS REMAINING" 
            icon="trending_up"
            avatars={[
              "https://lh3.googleusercontent.com/aida-public/AB6AXuDzZkKncOA8M-rKh-NwMmuApqCDnLK_4UQc2e2PWmLOLOY9rudrk1BJj4EOZApR_iVA9Gm9HNBeTvx_WKeU4Fn17Pt6d6p_BI1XTzLU6HCAApkgMYQ0nc8esmwK_U-SqjzhH2YweCpCUYp9VFczfjCfrF93Eq3GalWUfQEOLP1-qJFYXvW6XhCccSTvBKwKDQcHlu4EK-nTIVFY-0fFRwfJJR_r5SBl20UewNq8sWUeNwNZlxdgSfJmOqWK7Qxt0f6SJ5yKG9juAodW",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuCQwxUSr_0DTfzKaBjtDaYm292vLuCzWTWvdxnMEHp74TqB8kDFEU8GJRHFyo73cpTH4kJwf0u-yH5NHjSVGKpRqNfr5KJv98GxQ1j3hGYVyAqbPFCAwgGfOIByxnRvc_4Yihv2zFYP-NY7E9Gp9IaVt12EHQLGp8r1LwbDBB9-rb0IR7v2DtqPj-BaAL1epGt_twsNhQUiwgHkdC25hcDOGCdvtHMQWyUrqhRjFr-TFilNl_1f95PtB7rrxyBk4P39v1nTStygm-Ic"
            ]}
          />
          <FlowCard 
            title="EO Pitch Deck" 
            accent="border-tertiary" 
            textColor="text-tertiary" 
            bg="bg-tertiary"
            progress={88} 
            remaining="DUE IN 2 DAYS" 
            icon="rocket_launch"
            avatars={[
              "https://lh3.googleusercontent.com/aida-public/AB6AXuAGeRw0dkKDp2B2rcisientqw6IeSCP-tA19bB3cWFUJ5b0toZBvJp83ZdfsacuQbOyYB3b3bkmok_wXmYeJVPbw6HOuHBhz2K6LHO7Iu7DzD4yNCiaNmC-9JZcTn7Sf0YZbIW6nvGiyA_676qZdJOWw5l5Agj7XY9UKtdPd07TBGhoh9DAZJ4_yCWTD1migFBB-8df65vTU8Gmdad_SFcNRZTb2tH0h-QAduzGg8yjdD8wu9bghfpWWFZYv1-_qb4pQaKS7Ff1irjU"
            ]}
          />
        </div>
      </section>

      {/* Timeline / Activity Feed */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
          <h2 className="font-headline text-xl font-bold">Timeline</h2>
          <div className="space-y-6 relative before:content-[''] before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:bg-outline-variant">
            <TimelineItem time="5:00 PM" title="Study @ Library" sub="Physics Flow Group" active />
            <TimelineItem time="8:30 PM" title="Pitch Review" sub="Friends / Venture Club" />
          </div>
          <div className="bg-gradient-to-br from-surface-container-high to-surface-container p-4 rounded-lg space-y-3 mt-8">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary fill-1">stars</span>
              <span className="text-xs font-bold text-secondary tracking-widest uppercase">Achievement</span>
            </div>
            <p className="text-sm font-medium">You completed <span className="text-secondary">7 flows</span> this week! You're in the top 5% of Doon School.</p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <h2 className="font-headline text-xl font-bold">Activity Feed</h2>
          <ActivityCard 
            user="Sarah_K" 
            action="completed task" 
            task="Final Polish" 
            flow="EO Pitch Deck Flow" 
            time="2h ago"
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuBnnwu3bpg7-huLFPWL_y_hs-be5gqpumeau-iN04yD54h6-ZMUvbW4ay43P67yshpK31zmH77kMAOHTe4bIXWEZnw8MoDThs46ZFNauOYWpYSuWYDdamzM19PPPGizjvzWOQIhzHbsnz_Cbtd14OnuN9W1CeJyfG55w4aieAtJxSIBEROrtvyZ8XZ94Rf_V64MOqDjFRblIIsiJA3X31WUqflct_pJtY5N4vutRREHAVYK_PWoLJpDiIMk6ujHrRBcpD6fWOJwysJ6"
            contentImg="https://lh3.googleusercontent.com/aida-public/AB6AXuDAIJ82aZHLoPJDKlFXDixEA3YY7OjjlAMcrnM2WS4GQVnN62g_MsgicdDl-mOgvmO5K7rs58JUlRLuuMhnQAJqNRoxtxzoZ77rulZ-mjMDhGuCyr3WiXyDoqHe3pCRmQSvSsD4njD3ltRgfnx50ZuXbBBOI48Vkdxibn6ipwajx0UM9ugaaVwiehCdIfTKcPfFOSySPGFg9EEN6Lrzs1fZq12pFhmsrHDsCMEB1tyrqNjIElzECZwsN67DsvNbboIrMAlb5-eBjHN1"
          />
        </div>
      </section>
    </div>
  );
};

const StoryItem = ({ name, src, borderColor }) => (
  <div className="flex-none w-20 flex flex-col items-center gap-2">
    <div className={`w-16 h-16 rounded-full p-0.5 border-2 ${borderColor}`}>
      <img className="w-full h-full rounded-full object-cover" src={src} alt={name} />
    </div>
    <span className="text-[10px] font-bold truncate w-full text-center">{name}</span>
  </div>
);

const FlowCard = ({ title, remaining, progress, avatars, accent, textColor, icon, bg }) => (
  <div className={`bg-surface-container p-5 rounded-lg border-l-4 ${accent}`}>
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-xs text-outline font-medium uppercase tracking-tighter">{remaining}</p>
      </div>
      <span className={`material-symbols-outlined ${textColor}`}>{icon}</span>
    </div>
    <div className="space-y-3">
      <div className="h-1.5 w-full bg-surface-variant rounded-full overflow-hidden">
        <div className={`h-full ${bg}`} style={{ width: `${progress}%` }}></div>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex -space-x-2">
          {avatars.map((src, i) => (
            <img key={i} className="w-6 h-6 rounded-full border border-surface-container object-cover" src={src} alt="avatar" />
          ))}
          <div className="w-6 h-6 rounded-full border border-surface-container bg-surface-variant flex items-center justify-center text-[8px] font-bold">+4</div>
        </div>
        <span className={`text-xs font-bold ${textColor}`}>{progress}% Done</span>
      </div>
    </div>
  </div>
);

const TimelineItem = ({ time, title, sub, active }) => (
  <div className={`relative pl-8 space-y-1 ${active ? '' : 'opacity-60'}`}>
    <div className={`absolute left-1.5 top-1.5 w-3 h-3 rounded-full ${active ? 'bg-primary ring-4 ring-surface' : 'bg-outline-variant ring-4 ring-surface'}`}></div>
    <p className={`text-xs font-bold ${active ? 'text-primary' : 'text-outline'}`}>{time}</p>
    <h4 className="font-bold text-sm">{title}</h4>
    <p className="text-xs text-outline">{sub}</p>
  </div>
);

const ActivityCard = ({ user, action, task, flow, time, img, contentImg }) => (
  <article className="bg-surface-container rounded-lg overflow-hidden group transition-all hover:bg-surface-container-high">
    <div className="p-4 flex items-center gap-3">
      <img className="w-8 h-8 rounded-full" src={img} alt={user} />
      <div>
        <p className="text-sm font-bold">{user} <span className="font-normal text-outline">{action}</span> {task}</p>
        <p className="text-[10px] text-outline uppercase font-medium">{flow} • {time}</p>
      </div>
    </div>
    <div className="px-4 pb-6 space-y-4">
      <div className="aspect-video w-full rounded-lg overflow-hidden bg-surface-container-low">
        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={contentImg} alt="content" />
      </div>
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-1.5 text-outline hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-lg">favorite</span>
          <span className="text-xs font-bold">24</span>
        </button>
        <button className="flex items-center gap-1.5 text-outline hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-lg">forum</span>
          <span className="text-xs font-bold">3</span>
        </button>
        <button className="ml-auto flex items-center gap-1.5 text-outline hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-lg">share</span>
        </button>
      </div>
    </div>
  </article>
);

export default Home;
