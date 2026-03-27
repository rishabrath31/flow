import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
      {/* Top Navigation */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-[#091328] shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
            <img 
              alt="User profile" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhDmWj4Ax1gdyaPrJGB7eweCGhepWrFOrZoyFJCZLFKPGQC0xgdyO3bY-72_jB7sPZcKcp5CeX4LEF_2VSjzWWL-Ki_EJJ_pUcrk6Mvz19KocPnZ58cseSjvpLQXPdehFxXo3NB8VHr4Vi87zWOctiltRQhvIZdMg9mpvXuvIF_To2GVoicU1DmZ9d-uIckdZ3T_lsPvzCetPEE_rVRyqWwSqxea4atELj4J0tOFcTqaUW2iRcqR7wpjlavuRmoYgdbEUsWFGZxM-o" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-headline font-bold text-2xl tracking-tight text-primary">Editorial Vitality</h1>
        </div>
        <button className="text-primary hover:bg-[#0f1930] transition-colors p-2 rounded-full">
          <span className="material-symbols-outlined">group_work</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-[#060e20]/60 backdrop-blur-xl rounded-t-[2rem] shadow-[0px_-24px_48px_rgba(0,0,0,0.4)] md:max-w-md md:left-1/2 md:-translate-x-1/2 md:rounded-full md:bottom-6 md:px-8">
        <Link 
          to="/" 
          className={`flex flex-col items-center justify-center py-2 transition-all active:scale-90 ${isActive('/') ? 'text-primary' : 'text-slate-500 hover:text-primary/70'}`}
        >
          <span className="material-symbols-outlined">home</span>
          <span className="font-headline text-[10px] font-semibold tracking-wide uppercase mt-1">Home</span>
        </Link>
        <Link 
          to="/flows" 
          className={`flex flex-col items-center justify-center transition-all active:scale-90 ${isActive('/flows') ? 'editorial-gradient text-white rounded-full px-6 py-2 shadow-lg shadow-primary/20' : 'text-slate-500 py-2 hover:text-primary/70'}`}
        >
          <span className={`material-symbols-outlined ${isActive('/flows') ? 'fill-1' : ''}`}>insights</span>
          <span className="font-headline text-[10px] font-semibold tracking-wide uppercase mt-1">Flows</span>
        </Link>
        <Link 
          to="/chat" 
          className={`flex flex-col items-center justify-center py-2 transition-all active:scale-90 ${isActive('/chat') ? 'text-primary' : 'text-slate-500 hover:text-primary/70'}`}
        >
          <span className="material-symbols-outlined">forum</span>
          <span className="font-headline text-[10px] font-semibold tracking-wide uppercase mt-1">Chat</span>
        </Link>
        <Link 
          to="/profile" 
          className={`flex flex-col items-center justify-center py-2 transition-all active:scale-90 ${isActive('/profile') ? 'text-primary' : 'text-slate-500 hover:text-primary/70'}`}
        >
          <span className="material-symbols-outlined">person</span>
          <span className="font-headline text-[10px] font-semibold tracking-wide uppercase mt-1">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default Layout;
