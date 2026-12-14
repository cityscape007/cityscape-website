(function(){
var nav=document.getElementById('nav');
addEventListener('scroll',function(){nav.classList.toggle('solid',scrollY>60)});
var m=document.getElementById('menu');
document.getElementById('burger').onclick=function(){m.classList.toggle('open')};
m.querySelectorAll('a').forEach(function(a){a.onclick=function(){m.classList.remove('open')}});
document.getElementById('y').textContent=new Date().getFullYear();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target.querySelector('b'),t=+el.dataset.n,i=0;var id=setInterval(function(){i+=Math.max(1,Math.ceil(t/40));if(i>=t){i=t;clearInterval(id)}el.textContent=i},35);co.unobserve(e.target)})},{threshold:.5});
document.querySelectorAll('.stats>div').forEach(function(d){co.observe(d)});
var imgs=['Members room/12 floor image/2.jpeg','DSC06920.jpg','Members room/12 floor image/6.jpeg','IMG_1481.jpg','Members room/12 floor image/10.jpeg','DSC06939.jpg','Members room/12 floor image/11.jpeg','Gy_1.jpg','Members room/12 floor image/4.jpeg','DSC06966.jpg','Wellness2.jpg','Members room/12 floor image/8.jpeg','DSC06984.jpg','Gellary_image_1.jpeg'];
var g=document.getElementById('grid'),lb=document.createElement('div');lb.id='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
imgs.forEach(function(p){var s='/'+encodeURI(p),i=new Image();i.loading='lazy';i.src=s;i.alt='Cityscape Lifestyle';i.onclick=function(){lb.firstChild.src=s;lb.classList.add('on')};i.onerror=function(){i.remove()};g.appendChild(i)});
lb.onclick=function(){lb.classList.remove('on')};
document.getElementById('form').onsubmit=function(e){e.preventDefault();var f=e.target;var b='Name: '+f.name.value+'\nPhone: '+f.phone.value+'\nEmail: '+f.email.value+'\n\n'+f.msg.value;location.href='mailto:info@cityscapelifestyle.com?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(b)};
})();
