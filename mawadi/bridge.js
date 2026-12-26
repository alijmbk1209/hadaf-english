// Each subject runs in its own frame, so each keeps its own look. This follows the light or dark theme
// and reports the open section so that links and Back work.
(()=>{let top=null;try{if(parent!==self&&parent.document)top=parent}catch(e){}
if(!top)return;
const r=top.document.documentElement,me=document.documentElement,sync=()=>{const t=r.getAttribute('data-theme');t?me.setAttribute('data-theme',t):me.removeAttribute('data-theme')};
sync();new top.MutationObserver(sync).observe(r,{attributes:true,attributeFilter:['data-theme']});
addEventListener('hashchange',()=>top.subjectMoved?.(location.hash.slice(1)));})();
