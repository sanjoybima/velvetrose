
function toastMsg(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.style.cssText='position:fixed;bottom:18px;right:18px;background:#74213f;color:#fff;padding:13px 18px;border-radius:5px;z-index:2000;font-size:12px;box-shadow:0 8px 24px #0003';document.body.appendChild(t)}t.textContent=msg;t.style.opacity='1';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.style.opacity='0',2200)}
function subscribeForm(e){e.preventDefault();toastMsg('Thanks for joining our mailing list!');e.target.reset()}
function contactForm(e){e.preventDefault();toastMsg('Thank you! We will be in touch soon.');e.target.reset()}
document.querySelectorAll('.navbar-nav .nav-link').forEach(l=>l.addEventListener('click',()=>{let c=document.querySelector('.navbar-collapse');if(c.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(c).hide()}));
