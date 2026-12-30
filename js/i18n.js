window.I18N = {en:{},fr:{},ar:{}};
const loadLocale = async lang => { try { const res=await fetch(`locales/${lang}.json`); I18N[lang]=await res.json(); } catch(e) { I18N[lang]=I18N.en; } };
