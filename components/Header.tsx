
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 pt-4 pb-2 max-w-md mx-auto w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="size-10 rounded-full bg-cover bg-center border-2 border-primary/20 shadow-sm"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBbAoq70XIs8N20gTNYx_6wbrEQHJ_B16GhdY8INZG32azHOjUFjz2S64nA1cplgOkQikVfiNOoOX_BwGJQ8JRUmMeLuh01cp53_kv_FPaBEZjFSGljiR32gwYmrOQAAlMO_EAt6lfBs4E-GJS5jXoUwveh6hYdj_27RP8Di60deU-bVcQXqtxstQG-24yfa8omzyO1k7k1_AfSGWFulC8dVwnsj8Fef4Nbi7ldDywXKZc7SgKvpMyp8BHhPxrLZ1WvyYLg0Wi2YvU")' }}
          />
          <div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Good morning,</p>
            <h1 className="text-base font-bold leading-tight">Explorer Alex</h1>
          </div>
        </div>
        <button className="size-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-colors">
          <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">notifications</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
