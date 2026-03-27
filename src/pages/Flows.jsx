import React from 'react';
import { Link } from 'react-router-dom';

const Flows = () => {
  return (
    <div className="space-y-12">
      {/* Section: Create Post */}
      <section className="space-y-6">
        <h2 className="font-headline text-3xl font-extrabold tracking-tight">Express</h2>
        <div className="bg-surface-container rounded-lg p-6 space-y-4">
          <div className="space-y-2">
            <textarea 
              className="w-full bg-surface-container-lowest border-none rounded-lg p-4 text-on-surface placeholder-outline focus:ring-2 focus:ring-primary/20 min-h-[120px] resize-none" 
              placeholder="What's evolving in your world?"
            ></textarea>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-surface-container-high px-4 py-2 rounded-full hover:bg-surface-bright transition-all">
              <span className="material-symbols-outlined text-secondary">image</span>
              <span className="text-sm font-medium">Add Photo</span>
            </button>
            <select className="bg-surface-container-high border-none rounded-full px-4 py-2 text-sm font-medium focus:ring-0">
              <option>Batch</option>
              <option>House</option>
              <option>Group</option>
            </select>
          </div>
          {/* Suggested Action Pulse */}
          <div className="glass-panel p-5 rounded-lg border-l-4 border-tertiary flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 editorial-gradient rounded-full flex items-center justify-center text-white">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface">Turn this into a Flow?</p>
                <p className="text-xs text-on-surface-variant">Connect with others on this journey.</p>
              </div>
            </div>
            <button className="text-tertiary font-bold text-sm uppercase tracking-wider">Create</button>
          </div>
          <button className="w-full editorial-gradient py-4 rounded-full font-bold text-lg shadow-[0px_24px_48px_rgba(100,94,251,0.2)] active:scale-95 transition-transform">
            Post Update
          </button>
        </div>
      </section>

      {/* Section: Create Flow */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-headline text-3xl font-extrabold tracking-tight">Initiate Flow</h2>
          <span className="text-secondary text-xs font-bold uppercase tracking-widest">Action Required</span>
        </div>
        <div className="bg-surface-container-low rounded-lg p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-outline-variant uppercase tracking-widest px-2">Flow Name</label>
              <input 
                className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20" 
                placeholder="e.g., Quantum Theory Deep-Dive" 
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-outline-variant uppercase tracking-widest px-2">Type</label>
              <div className="flex gap-2">
                <button className="flex-1 py-3 rounded-lg bg-secondary text-on-secondary text-sm font-bold">Study</button>
                <button className="flex-1 py-3 rounded-lg bg-surface-container-highest text-on-surface-variant text-sm font-bold">Activity</button>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-xs font-bold text-outline-variant uppercase tracking-widest px-2">Invite Network</label>
            <div className="flex -space-x-3 overflow-hidden p-2">
              <img className="inline-block h-12 w-12 rounded-full ring-4 ring-surface-container-low" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpMfDmNZOqSyusVjoHRKvZ4iQ5M0xgqwG4mK9gRT2GRPq9ZmaTWFTkZ0LYqPGnnsWqw7XLpNCZQwgNln7i5A-7qRduenHNwBVnQdQviT_5uT4ADjlw3K7AlR9Up9BlJ0fAJjBorlIN22WuuJ4ZLbT4R8Pb_UTKcmCiZrPsQlj1rZl0CF2pOc6VSzkFgUl7a2VWWd8QBIBfA6tzWvyFlfa-2-n8UZ0X_zV4gwnfKGu-o2yIc2-TlztXGdxFpvu-qSBYvPOJCceizn-4" alt="avatar" />
              <img className="inline-block h-12 w-12 rounded-full ring-4 ring-surface-container-low" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2gaQ1GhW5ypVa5Ym9MrsuSlW2l50qyv718DsjcFIl9r_rpUhXI7SXkxLVJXN8IhIkk7S18aSODitknzvKKFUgpBwn1RJWBFR4gD1MDeG3_pg1yYracTBvYPTsMG_vpd7C9Sn_8BHXprv9rSgROHD3v2o2YqNicAm9q2vRjnWd0LBfRxLwH0HQgB12yqAtcTE4ewTFu8eAN-kZAOwrgcHLxOq54TXquZN9nUHdYfb6HYdxWAwyxY3ZfHNgpN-47gcWy395464Ludo-" alt="avatar" />
              <img className="inline-block h-12 w-12 rounded-full ring-4 ring-surface-container-low" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLq-IF9yOsoSAHL2zxYOzgX3m-KNIRKciG7iKs7sHHX3Z-yi33ftdRk1tggvlPMho1uosubqdiSuyo_s_13Mbov9KtRE7sxKgLg2JlYDvA03NwT4f3omYff0QfkUBlKxnNWoQvl_b-pYnXxIh7ha8L1lotq01hQJ40D5xrLUaka2PZDuEISt2wvXmEf64Y7Y8wZPFjZd2ipJe4dHyhCDzfZ1N7acnUGd10uYr5Vn-tLgN9DvRbpM4JS4T98ppZN8PCCZ7MWLpwvxPr" alt="avatar" />
              <div className="h-12 w-12 rounded-full ring-4 ring-surface-container-low bg-surface-bright flex items-center justify-center text-primary font-bold cursor-pointer">
                <span className="material-symbols-outlined">add</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Flows List */}
      <section className="space-y-6">
        <h2 className="font-headline text-3xl font-extrabold tracking-tight">Active Flows</h2>
        <div className="grid grid-cols-1 gap-6">
          <ActiveFlowItem 
            title="Creative Directing 101" 
            members="12 Members Active" 
            progress={68} 
            verified 
            link="/flows/1"
            avatars={[
              "https://lh3.googleusercontent.com/aida-public/AB6AXuByRViIjmMa8zH3nFjwdKhFLgTBeJbEr396pwclKQHDNtzKbWmtLesvn7mFc9w8TK0RdwayKET4eX2ircU309fxSzobEbqj5VfP2e7Dg3-NtfwPCnHGKbD924BEP45QeaeO67OP0DKd3q8locvGSZMg5PFChnXHxP4HHBltZsP5SBA9KVVvaMn6hgSDcpWzLpZT6-LztWFyaG1bHkMDUJrsRbyzNKWpfgMy05g1_7QmaQuU96vff8tqVBtgrCMzBGLwmy8wuzoPvUfk",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuBnTyB9DvufI4aBpu7vHFf5wPCLUsMRIUUh6_ivG6K7uOGU97Ru3cm8ySjeBptTyfzH2Mh53P471UONwfX2UwO03TsQa2ZDCk1S-ABFPo8vD7JglTqs1gAgkizohsnBGeagyVQ-b1MxdM_qxej8KTRmPxw6yBBBuPk4pn3eglTAmhdd-lZv_PwV-ST2W8l-VHcnhekvFvrQ3tZsjMn1NEgGv83rQiXAlaIsybsOc3sXlDQATBDBUG_ndkOHOcpWNnR5dtRmqvvtpHjk"
            ]}
          />
          <ActiveFlowItem 
            title="Morning Ritual: Deep Work" 
            members="4 Friends Joined" 
            progress={33} 
            live 
            accent="secondary"
            bg="bg-secondary"
            link="/flows/2"
            avatars={[
              "https://lh3.googleusercontent.com/aida-public/AB6AXuCH8cTYmPJwKZQXgbxxcOeAZr_ja4sib4nVu8hvf2ba-tQFhgcZrbI6AE2awB3dh6P9nAR1seaHojpBMOB13vZmM12UIk016gFgLe57-gJH1kRoRZdia3gPxDUV2YlVH2-O_OMlTIBck4Yoz5pAZbOsqU_b_u3XCJrsWImrLL1gRf6CQbDoKphRestMsjYyOkmyMaKZjTk-eDeLxiYVclFoNty9QhZE1jPdDxDV51DkldcS2gGLph6wwq3aI9qgJ-GFueNIytHT4_CE"
            ]}
          />
        </div>
      </section>
    </div>
  );
};

const ActiveFlowItem = ({ title, members, progress, verified, live, link, avatars, accent = "tertiary", bg = "bg-tertiary" }) => (
  <div className="bg-surface-container p-6 rounded-lg space-y-6 transition-all hover:translate-y-[-4px]">
    <div className="flex justify-between items-start">
      <div className="space-y-1">
        <h3 className="font-headline text-xl font-bold">{title}</h3>
        <p className="text-sm text-on-surface-variant font-medium">{members}</p>
      </div>
      {verified && (
        <span className="bg-tertiary/10 text-tertiary text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">Verified Flow</span>
      )}
      {live && (
        <div className="flex gap-1 items-center">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          <span className="text-[10px] font-bold text-secondary uppercase">Live</span>
        </div>
      )}
    </div>
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-bold text-outline">
        <span>PROGRESS</span>
        <span>{progress}%</span>
      </div>
      <div className="w-full bg-surface-container-low h-2 rounded-full overflow-hidden">
        <div className={`h-full ${bg} rounded-full transition-all duration-1000`} style={{ width: `${progress}%`, boxShadow: accent === 'tertiary' ? '0 0 12px rgba(97,194,255,0.4)' : 'none' }}></div>
      </div>
    </div>
    <div className="flex items-center justify-between pt-2">
      <div className="flex -space-x-2">
        {avatars.map((src, i) => (
          <div key={i} className="w-8 h-8 rounded-full border-2 border-surface-container overflow-hidden">
            <img className="w-full h-full object-cover" src={src} alt="member" />
          </div>
        ))}
      </div>
      <Link to={link || "#"} className={`text-sm font-bold flex items-center gap-1 ${accent === 'secondary' ? 'bg-secondary text-on-secondary px-6 py-2 rounded-full' : 'text-primary'}`}>
        {accent === 'secondary' ? 'Join Session' : (
          <>Resume <span className="material-symbols-outlined text-sm">arrow_forward</span></>
        )}
      </Link>
    </div>
  </div>
);

export default Flows;
