(()=>{
  const english=document.documentElement.lang==='en';
  const toggle=document.createElement('button');
  toggle.id='chooseLanguage';toggle.type='button';
  toggle.setAttribute('translate','no');toggle.lang=english?'zh-CN':'en';
  toggle.textContent=english?'中文':'EN';
  toggle.setAttribute('aria-label',english?'切换至中文':'Switch to English');
  toggle.addEventListener('click',()=>{
    if(typeof saveVisitProgress==='function'&&!pendingVisitResume)saveVisitProgress();
    const url=new URL(location.href);
    url.searchParams.set('lang',english?'zh':'en');
    location.assign(url.href);
  });
  document.getElementById('walkView').after(toggle);
  const home=document.querySelector('.identity');
  if(english){
    const url=new URL(home.href);url.searchParams.set('lang','en');home.href=url.href;
    const note=document.createElement('p');
    note.className='translation-note';
    note.textContent='English preview · Selected guides are available in English. Other essays and research notes remain in Chinese.';
    document.getElementById('readerPanel').append(note);
  }
  function link(){
    const a=document.createElement('a');
    a.href='https://github.com/judefluen-coder/orsay-slow-walk';
    a.textContent=english?'Orsay Slow Walk on GitHub ↗':'在 GitHub 查看项目 ↗';
    a.target='_blank';a.rel='noopener noreferrer';a.className='repository-link';return a;
  }
  document.querySelector('.museum-info').append(link());
  const book=document.getElementById('memoryBook');
  new MutationObserver(()=>{
    const footer=book.querySelector('footer');
    if(footer&&!footer.querySelector('.repository-link'))footer.prepend(link());
  }).observe(book,{childList:true});
})();
