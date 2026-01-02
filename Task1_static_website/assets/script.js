function learnMore(){ alert(getText('ICDS helps children & women welfare.','ICDS बालक व महिलांसाठी उपयुक्त सेवा आहे.')); }
function getText(en, mr){ return window.lang === 'mr' ? mr : en; }

/* Theme toggle */
function toggleTheme(){
  document.body.classList.toggle('dark');
  localStorage.setItem('icds_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}

/* Language toggle */
window.lang = localStorage.getItem('icds_lang') || 'en';
function toggleLang(){
  window.lang = window.lang === 'en' ? 'mr' : 'en';
  localStorage.setItem('icds_lang', window.lang);
  updateLanguage();
}
function updateLanguage(){
  document.querySelectorAll('[data-en]').forEach(el => {
    el.innerText = (window.lang === 'en') ? el.dataset.en : el.dataset.mr;
  });
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el=>{
    const en = el.getAttribute('placeholder-en') || el.getAttribute('placeholder');
    const mr = el.getAttribute('placeholder-mr') || en;
    el.setAttribute('placeholder', window.lang === 'en' ? en : mr);
  });
}

/* Search across visible 'searchable' sections */
function doSearch(q){
  q = (q||'').trim().toLowerCase();
  const section = document.getElementById('searchable');
  if(!section){ return; }
  const cards = section.querySelectorAll('.card, article, h2, p, li, figure, h3');
  cards.forEach(node => {
    const text = (node.innerText || '').toLowerCase();
    node.style.display = text.includes(q) || q === '' ? '' : 'none';
  });
}

/* PDF download - points to a sample PDF in assets */
function downloadPDF(){
  const link = document.createElement('a');
  link.href = 'assets/ICDS_PDF.pdf';
  link.download = 'ICDS_Info.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

/* Contact submit alert */
function alertContact(){
  alert(getText('Thank you! Your message has been received.','धन्यवाद! तुमचा संदेश प्राप्त झाला आहे.'));
}

/* Init on load: set theme & language */
document.addEventListener('DOMContentLoaded', function(){
  if(localStorage.getItem('icds_theme') === 'dark'){ document.body.classList.add('dark'); }
  updateLanguage();
});
