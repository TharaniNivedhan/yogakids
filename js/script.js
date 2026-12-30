// Shared header and footer partials
async function loadPartials(){
 const headerHost=document.querySelector('[data-include="header"]');
 const footerHost=document.querySelector('[data-include="footer"]');
 const [header,footer]=await Promise.all([fetch('partials/header.html'),fetch('partials/footer.html')]);
 if(headerHost) headerHost.innerHTML=await header.text();
 if(footerHost) footerHost.innerHTML=await footer.text();
 initSite();
}
function initSite(){
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav) toggle.addEventListener('click',()=>{nav.classList.toggle('show');toggle.setAttribute('aria-expanded',nav.classList.contains('show'));});
 document.querySelectorAll('.js-open-admission').forEach(btn=>btn.addEventListener('click',openAdmission));
 const modal=document.querySelector('#admissionModal');
 if(modal){modal.querySelector('.modal-close').addEventListener('click',closeAdmission);modal.addEventListener('click',e=>{if(e.target===modal)closeAdmission()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAdmission()});}
 document.querySelectorAll('.enquiry-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const status=form.querySelector('.form-status');if(status)status.textContent='Thank you! Your enquiry has been noted in this demo. Connect a form backend or email service to receive submissions.';form.reset();}));
 document.querySelectorAll('.faq-question').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.faq-item');item.classList.toggle('open');btn.setAttribute('aria-expanded',item.classList.contains('open'));}));
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const top=document.querySelector('.back-top');if(top){window.addEventListener('scroll',()=>top.classList.toggle('show',window.scrollY>500));top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
 // reveal observer is initialized after partial insertion
 const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 // open modal when URL contains #admission
 if(location.hash==='#admission') openAdmission();
}
function openAdmission(){const modal=document.querySelector('#admissionModal');if(!modal)return;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('no-scroll');setTimeout(()=>modal.querySelector('input')?.focus(),150)}
function closeAdmission(){const modal=document.querySelector('#admissionModal');if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('no-scroll')}
document.addEventListener('DOMContentLoaded',loadPartials);
document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".count-number");

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = Number(counter.dataset.target);
                const suffix = counter.dataset.suffix || "";
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {

                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    const easedProgress = 1 - Math.pow(1 - progress, 3);
                    const currentValue = Math.floor(target * easedProgress);

                    counter.textContent = currentValue + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + suffix;
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => observer.observe(counter));

});



document.addEventListener("DOMContentLoaded", () => {

    const whyElements = document.querySelectorAll(
        ".why-heading, .why-card, .why-center"
    );

    const whyObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("why-visible");
                whyObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    whyElements.forEach(element => {
        whyObserver.observe(element);
    });

});


