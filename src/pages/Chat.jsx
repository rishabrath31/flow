import React from 'react';

const Chat = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-160px)]">
      {/* Sidebar: Networks & Flows */}
      <aside className="lg:col-span-3 space-y-8 hidden lg:block overflow-y-auto pr-4 no-scrollbar">
        <section>
          <h2 className="font-headline text-2xl font-bold mb-6 tracking-tight">Your Networks</h2>
          <div className="space-y-4">
            <NetworkItem 
              type="School" 
              name="St. Jude Alumni" 
              members="2,480 members" 
              activeCount="12 Active" 
              active 
            />
            <NetworkItem 
              type="EO Hub" 
              name="Founders Circle" 
              members="156 members" 
              activeCount="42 Active" 
              selected 
              live 
            />
            <NetworkItem 
              type="House" 
              name="Skyline Residences" 
              members="89 members" 
              activeCount="3 Active" 
            />
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-headline font-bold text-xl">Recent Flows</h2>
            <span className="material-symbols-outlined text-primary cursor-pointer">add_circle</span>
          </div>
          <div className="space-y-3">
            <RecentFlowItem title="Q4 Market Trends" time="2m ago" icon="insights" />
            <RecentFlowItem title="Design Systems sync" time="1h ago" icon="forum" />
          </div>
        </section>
      </aside>

      {/* Main Chat Area */}
      <div className="lg:col-span-9 flex flex-col bg-surface-container-low rounded-lg overflow-hidden relative shadow-xl">
        {/* Chat Header */}
        <div className="px-6 py-4 bg-surface-container flex items-center justify-between z-10 border-b border-outline-variant/10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/30">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuATSoiw4grIRnAmXUwJi0v5PDwjqQuo-eqP62p5Eg5DNc7-DMUsm-QAIS_fySAjoBUrD0F7mIgcsfni-90bl4sqs3aIjyYDUujiwWlN9oANWVdk960gKESgM7dMN0AcOesWKy--spyJqjNqCH16TCprmm7ebd8nSPWX1y-fgydTJpWrFci2PXMcxmlt3zTMvQ_DvX9IaaCne_omTRRiIChYgIPkG039pTq8AjmENb-0zOGIo3n2O7BEJRuFjQYXLrPKerP_dSCO0ORD" 
                  alt="Founders Circle" 
                />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-tertiary rounded-full border-2 border-surface-container"></div>
            </div>
            <div>
              <h3 className="font-headline font-bold text-lg leading-none">Founders Circle</h3>
              <p className="text-xs text-on-surface-variant mt-1">Marcus, Elena, and 14 others are online</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">videocam</button>
            <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">info</button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col-reverse no-scrollbar">
          <Message 
            user="Elena Rossi" 
            text="Has anyone reviewed the final proposal for the sustainability initiative? I think the editorial direction needs more 'vitality'." 
            time=""
            avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuBA5E0WMoq1oURe1BdvrgB9NanQojoVvLkpNRywKTw8G9om_O0dThRqNYkTmjWrwOlPKqutGvrw1t5QT14m9K8C-yEMYS5Y1N0jP6pJapzXKqxuewYE5uBuw8t0oqSHCM_4eMtVlF9PugJTeLwXh5SU5Gev7izKXVVWN_nZWO_s2N359fCg6VJ9oBZyk-3BF7jqcyh0mVkjX5_dsHy_gXH3IzuDdgr5V5JeVe7OyUBcYkG1SzqaHeSDdIqODnrwFRKZv8m6ok96rYpD"
          />
          <Message 
            self 
            text="Checking it now, Elena. I agree—the first section feels a bit static. Let's push for more asymmetric layouts and richer imagery." 
            time="10:42 AM • Seen" 
          />
          <div className="flex items-center justify-center py-4">
            <span className="px-4 py-1 rounded-full bg-surface-container-high text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Today</span>
          </div>
          <Message 
            user="Marcus Chen" 
            text="Just uploaded the latest moodboard to the Flow. Let me know what you think of the new typography pairing." 
            time=""
            avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuAf3FkO-nBafqu5Kw6Sw8IshpkgYz7po17VYdjxOTRMq5TB90VbSG7Rv7Gib5uUx7kjDmq2VklEvygq0nqsHj4HUCBNWydlFEcHkVhwLQvFycgAflF7rYOGOLNT0kyL5qXLL3KHqAkLTEY05j8x_MUUCTkiP8E_B2QX6amsHKn9L7kMo_PHse8u-NFlprhItzep1-FrdZRyaQX0Z10pQxcMp1MdfNRPxZaH8vlQnBHSqn4yFxXUNRGTbKJAqhuffGtT9rl2ZveIQgif"
          />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-surface-container-low border-t border-outline-variant/10">
          <div className="relative flex items-center bg-surface-container-lowest rounded-full p-2 ring-1 ring-outline-variant/20 focus-within:ring-primary/40 transition-all">
            <button className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary">
              <span className="material-symbols-outlined">add</span>
            </button>
            <input 
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-2 text-on-surface placeholder:text-outline" 
              placeholder="Share your thoughts..." 
              type="text"
            />
            <div className="flex gap-2 mr-2">
              <button className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary">
                <span className="material-symbols-outlined">mood</span>
              </button>
              <button className="w-10 h-10 flex items-center justify-center editorial-gradient text-white rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all">
                <span className="material-symbols-outlined fill-1">send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const NetworkItem = ({ type, name, members, activeCount, selected, live }) => (
  <div className={`p-4 rounded-lg transition-all cursor-pointer ${selected ? 'bg-surface-container border-l-4 border-primary shadow-lg' : 'bg-surface-container-low hover:bg-surface-container'}`}>
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs font-bold uppercase tracking-widest text-secondary">{type}</span>
      <div className="flex items-center gap-1">
        <div className={`w-2 h-2 rounded-full ${live ? 'bg-tertiary animate-pulse' : 'bg-tertiary'}`}></div>
        <span className="text-[10px] text-on-surface-variant">{activeCount}</span>
      </div>
    </div>
    <h3 className="font-headline font-bold text-lg mb-1">{name}</h3>
    <p className="text-xs text-on-surface-variant">{members}</p>
  </div>
);

const RecentFlowItem = ({ title, time, icon }) => (
  <div className="flex items-center gap-3 p-3 rounded-full bg-surface-container-lowest/50 hover:bg-surface-container transition-colors cursor-pointer">
    <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center">
      <span className="material-symbols-outlined text-primary">{icon}</span>
    </div>
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-[10px] text-on-surface-variant">Updated {time}</p>
    </div>
  </div>
);

const Message = ({ self, user, text, time, avatar }) => (
  <div className={`flex items-end gap-3 max-w-[80%] ${self ? 'self-end flex-row-reverse' : 'self-start'}`}>
    {!self && (
      <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
        <img className="w-full h-full object-cover" src={avatar} alt={user} />
      </div>
    )}
    <div className="flex flex-col">
      <div className={`p-4 rounded-2xl ${self ? 'rounded-br-none editorial-gradient text-white' : 'rounded-bl-none bg-surface-container text-sm'} shadow-md`}>
        {!self && <p className="font-bold text-secondary text-xs mb-1">{user}</p>}
        {text}
      </div>
      {time && (
        <div className={`flex mt-1 px-1 ${self ? 'justify-end' : 'justify-start'}`}>
          <span className="text-[10px] text-on-surface-variant">{time}</span>
        </div>
      )}
    </div>
  </div>
);

export default Chat;
