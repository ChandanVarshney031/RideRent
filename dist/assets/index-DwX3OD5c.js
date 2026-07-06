(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function s(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(t){if(t.ep)return;t.ep=!0;const i=s(t);fetch(t.href,i)}})();const oe=[{id:"car-1",brand:"Tesla",model:"Model S Plaid",year:2024,category:"EV",price:150,fuel:"Electric",transmission:"Automatic",seats:5,rating:4.9,image:"https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80",description:"Experience the pinnacle of electric performance. The Tesla Model S Plaid features tri-motor all-wheel drive, delivering 1,020 horsepower and a 0-60 mph time of under 2 seconds, all while seating five comfortably.",featured:!0},{id:"car-2",brand:"Porsche",model:"911 GT3 RS",year:2023,category:"Coupe",price:390,fuel:"Petrol",transmission:"Automatic",seats:2,rating:5,image:"https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80",description:"Track-bred and street-legal. The Porsche 911 GT3 RS is designed for maximum aerodynamics and handling, featuring a high-revving 4.0-liter naturally aspirated boxer engine that produces an unforgettable sound.",featured:!0},{id:"car-3",brand:"BMW",model:"M4 Competition",year:2024,category:"Coupe",price:190,fuel:"Petrol",transmission:"Automatic",seats:4,rating:4.8,image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",description:"A luxury sport coupe that refuses to compromise. The BMW M4 Competition combines aggressive styling, standard rear-wheel drive (or xDrive), and a high-performance twin-turbo inline-six engine.",featured:!0},{id:"car-4",brand:"Audi",model:"RS e-tron GT",year:2024,category:"EV",price:180,fuel:"Electric",transmission:"Automatic",seats:5,rating:4.8,image:"https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80",description:"Electrifying performance meets progressive luxury. Audi's flagship EV grand tourer offers impressive electric driving dynamics, standard quattro all-wheel drive, and a breathtaking digital cockpit.",featured:!0},{id:"car-5",brand:"Mercedes-Benz",model:"G-Class G63 AMG",year:2023,category:"SUV",price:320,fuel:"Petrol",transmission:"Automatic",seats:5,rating:4.9,image:"https://images.unsplash.com/photo-1520050206274-a1ae446cb3cc?auto=format&fit=crop&w=800&q=80",description:"An off-road icon reimagined with high-performance AMG power. The G63 features a twin-turbo V8 engine, triple locking differentials, and a hand-crafted luxurious interior suited for any environment.",featured:!1},{id:"car-6",brand:"Hyundai",model:"Ioniq 5 N",year:2024,category:"EV",price:110,fuel:"Electric",transmission:"Automatic",seats:5,rating:4.7,image:"https://images.unsplash.com/photo-1669062391629-9e8a3424d547?auto=format&fit=crop&w=800&q=80",description:"The retro-modern electric crossover tuned for track-day fun. With dual-motor AWD pushing 601 horsepower, standard drift mode, and virtual dual-clutch transmission shifts, it redefines EV driving engagement.",featured:!1},{id:"car-7",brand:"Ford",model:"Mustang Mach-E GT",year:2023,category:"SUV",price:115,fuel:"Electric",transmission:"Automatic",seats:5,rating:4.6,image:"https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80",description:"Combine electric convenience with muscle car DNA. The Mustang Mach-E GT offers rapid acceleration, a tech-focused vertical screen layout, and standard electronic all-wheel drive.",featured:!1},{id:"car-8",brand:"Chevrolet",model:"Corvette C8 Stingray",year:2023,category:"Coupe",price:240,fuel:"Petrol",transmission:"Automatic",seats:2,rating:4.9,image:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",description:"A mid-engine American masterpiece. The Corvette C8 pairs exotic supercar looks with a robust 6.2-liter naturally aspirated LT2 V8 engine, delivering exhilarating track speeds and everyday comfort.",featured:!1}],de=[{id:"booking-101",carId:"car-1",carName:"Tesla Model S Plaid",userEmail:"alex.smith@example.com",startDate:"2026-07-01",endDate:"2026-07-04",totalDays:3,totalPrice:450,status:"Completed",paymentStatus:"Paid",paymentMethod:"Credit Card",createdAt:"2026-06-25T14:32:00Z"},{id:"booking-102",carId:"car-3",carName:"BMW M4 Competition",userEmail:"sarah.jones@example.com",startDate:"2026-07-06",endDate:"2026-07-09",totalDays:3,totalPrice:570,status:"Confirmed",paymentStatus:"Paid",paymentMethod:"PayPal",createdAt:"2026-07-02T10:15:00Z"},{id:"booking-103",carId:"car-5",carName:"Mercedes-Benz G-Class G63 AMG",userEmail:"michael.b@example.com",startDate:"2026-07-15",endDate:"2026-07-17",totalDays:2,totalPrice:640,status:"Pending",paymentStatus:"Unpaid",paymentMethod:"Credit Card",createdAt:"2026-07-04T09:00:00Z"}],le=[{id:"rev-1",carId:"car-1",userName:"John Doe",rating:5,comment:"Absolutely mind-blowing acceleration! Extremely clean and advanced interior. Seating comfort is amazing.",date:"2026-06-28T10:00:00Z"},{id:"rev-2",carId:"car-1",userName:"Alice Cooper",rating:4,comment:"Incredible tech and speed. Range was solid, but Autopilot takes some getting used to.",date:"2026-07-02T15:30:00Z"},{id:"rev-3",carId:"car-2",userName:"Michael S.",rating:5,comment:"The GT3 RS is a masterpiece of engineering. Unbelievable downforce and handling on mountain passes.",date:"2026-06-30T18:45:00Z"},{id:"rev-4",carId:"car-3",userName:"Robert D.",rating:5,comment:"Stunning coupe, aggressive performance. The inline-6 engine sound is pure luxury.",date:"2026-07-03T12:00:00Z"},{id:"rev-5",carId:"car-3",userName:"Sarah C.",rating:4,comment:"Great suspension and response. Inside cabin noise is a bit high, but that's expected of a sport model.",date:"2026-07-04T09:15:00Z"}],D="riderent_cars",A="riderent_bookings",M="riderent_reviews";function U(){localStorage.getItem(D)||localStorage.setItem(D,JSON.stringify(oe)),localStorage.getItem(A)||localStorage.setItem(A,JSON.stringify(de)),localStorage.getItem(M)||localStorage.setItem(M,JSON.stringify(le))}function x(){return U(),JSON.parse(localStorage.getItem(D))||[]}function P(e){localStorage.setItem(D,JSON.stringify(e))}function ce(e){const n=x(),s={...e,id:`car-${Date.now()}`,rating:parseFloat(e.rating)||5,price:parseFloat(e.price),seats:parseInt(e.seats)||5,year:parseInt(e.year)||2024};return n.push(s),P(n),s}function me(e){const n=x(),s=n.findIndex(a=>a.id===e.id);return s!==-1?(n[s]={...n[s],...e,price:parseFloat(e.price),seats:parseInt(e.seats)||5,year:parseInt(e.year)||2024},P(n),!0):!1}function ue(e){const s=x().filter(a=>a.id!==e);P(s)}function k(){return U(),JSON.parse(localStorage.getItem(A))||[]}function z(e){localStorage.setItem(A,JSON.stringify(e))}function ge(e){const n=k(),s={...e,id:`booking-${Date.now()}`,createdAt:new Date().toISOString()};return n.push(s),z(n),s}function q(e,n){const s=k(),a=s.findIndex(t=>t.id===e);return a!==-1?(s[a].status=n,z(s),!0):!1}function pe(e,n){const s=k(),a=s.findIndex(t=>t.id===e);return a!==-1?(s[a].paymentStatus=n,z(s),!0):!1}function K(e,n,s,a=null){if(!n||!s)return!1;const t=new Date(n+"T00:00:00").getTime(),i=new Date(s+"T23:59:59").getTime();if(t>i)return!1;const l=k().filter(d=>d.carId===e&&d.status!=="Cancelled"&&d.id!==a);for(const d of l){const o=new Date(d.startDate+"T00:00:00").getTime(),c=new Date(d.endDate+"T23:59:59").getTime();if(t<=c&&i>=o)return!1}return!0}function Y(){return U(),JSON.parse(localStorage.getItem(M))||[]}function Z(e){return Y().filter(s=>s.carId===e)}function ve(e){const n=Y(),s={...e,id:`rev-${Date.now()}`,rating:parseInt(e.rating)||5,date:new Date().toISOString()};n.push(s),localStorage.setItem(M,JSON.stringify(n));const a=x(),t=a.findIndex(i=>i.id===e.carId);if(t!==-1){const i=n.filter(d=>d.carId===e.carId),r=i.reduce((d,o)=>d+o.rating,0),l=i.length>0?r/i.length:5;a[t].rating=Math.round(l*10)/10,P(a)}return s}function ye(){const e=x(),n=k(),s=new Date().toISOString().split("T")[0],a=new Date(s+"T00:00:00").getTime(),t=n.filter(m=>m.paymentStatus==="Paid"&&m.status!=="Cancelled").reduce((m,u)=>m+u.totalPrice,0),i=n.length,r=n.filter(m=>{if(m.status==="Cancelled")return!1;const u=new Date(m.startDate+"T00:00:00").getTime(),g=new Date(m.endDate+"T23:59:59").getTime();return a>=u&&a<=g}),l=r.length,d=e.length,o=new Set(r.map(m=>m.carId)),c=e.filter(m=>!o.has(m.id)).length,h=d>0?Math.round(c/d*100):100,f={};n.forEach(m=>{if(m.status==="Cancelled")return;const u=e.find(y=>y.id===m.carId),g=u?u.category:"Unknown";f[g]||(f[g]={count:0,revenue:0}),f[g].count+=1,m.paymentStatus==="Paid"&&(f[g].revenue+=m.totalPrice)});const E=Object.keys(f).map(m=>({name:m,count:f[m].count,revenue:f[m].revenue})),L=[...n].sort((m,u)=>new Date(u.createdAt).getTime()-new Date(m.createdAt).getTime()).slice(0,5);return{totalEarnings:t,totalBookingsCount:i,activeRentalsCount:l,fleetSize:d,availabilityRate:h,availableCarsCount:c,categoriesList:E,recentBookings:L}}const N="riderent_users",F="riderent_token",fe="riderent-super-secret-key-987654321",he=[{email:"admin@riderent.com",password:"admin123",name:"System Admin",role:"Admin"},{email:"user@riderent.com",password:"user123",name:"John Doe",role:"User"}];function j(e){const n=String.fromCharCode.apply(null,new Uint8Array(e));return btoa(n).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function Q(e){const n=e.replace(/-/g,"+").replace(/_/g,"/"),s=atob(n),a=new Uint8Array(s.length);for(let t=0;t<s.length;t++)a[t]=s.charCodeAt(t);return a}async function X(){const e=new TextEncoder;return crypto.subtle.importKey("raw",e.encode(fe),{name:"HMAC",hash:{name:"SHA-256"}},!1,["sign","verify"])}function _(e){const s=new TextEncoder().encode(JSON.stringify(e));return j(s)}function be(e){const n=Q(e);return JSON.parse(new TextDecoder().decode(n))}async function Ee(e){const s=_({alg:"HS256",typ:"JWT"}),a=_(e),t=await X(),i=new TextEncoder,r=await crypto.subtle.sign("HMAC",t,i.encode(`${s}.${a}`)),l=j(r);return`${s}.${a}.${l}`}async function Ie(e){if(!e)return null;try{const n=e.split(".");if(n.length!==3)return null;const[s,a,t]=n,i=await X(),l=new TextEncoder().encode(`${s}.${a}`),d=Q(t);if(!await crypto.subtle.verify("HMAC",i,d,l))return null;const c=be(a);return c.exp&&Date.now()/1e3>c.exp?null:c}catch(n){return console.error("JWT validation error:",n),null}}function ee(){localStorage.getItem(N)||localStorage.setItem(N,JSON.stringify(he))}function te(){return ee(),JSON.parse(localStorage.getItem(N))||[]}function we(e){localStorage.setItem(N,JSON.stringify(e))}async function ae(e,n){const a=te().find(r=>r.email.toLowerCase()===e.trim().toLowerCase());if(!a||a.password!==n)throw new Error("Invalid email or password.");const t={email:a.email,name:a.name,role:a.role,exp:Math.floor(Date.now()/1e3)+3600,iat:Math.floor(Date.now()/1e3)},i=await Ee(t);return localStorage.setItem(F,i),{token:i,user:{email:a.email,name:a.name,role:a.role}}}async function Le(e,n,s){const a=te(),t=n.trim().toLowerCase();if(a.some(l=>l.email.toLowerCase()===t))throw new Error("An account with this email already exists.");const r={email:t,password:s,name:e.trim(),role:"User"};return a.push(r),we(a),ae(t,s)}async function Be(){const e=localStorage.getItem(F);if(!e)return null;const n=await Ie(e);return n?{email:n.email,name:n.name,role:n.role}:(ne(),null)}function ne(){localStorage.removeItem(F)}let H="explore-view",b=null,p={start:"",end:""},O="tab-bookings",v=null,T=null;function ie(e,n){const s=new Date(e+"T00:00:00"),a=new Date(n+"T00:00:00"),t=Math.abs(a-s);return Math.ceil(t/(1e3*60*60*24))+1}function w(e){return e?new Date(e+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):""}function $(){const e=document.getElementById("btn-header-login"),n=document.getElementById("header-user-profile"),s=document.getElementById("header-user-name"),a=document.getElementById("header-role-tag"),t=document.getElementById("header-user-avatar"),i=document.getElementById("btn-nav-admin");v?(e.classList.add("hidden"),n.classList.remove("hidden"),s.textContent=v.name,a.textContent=v.role,a.className=`role-tag ${v.role.toLowerCase()}`,t.textContent=v.name.charAt(0).toUpperCase(),v.role==="Admin"?i.classList.remove("hidden"):(i.classList.add("hidden"),H==="admin-view"&&B("explore-view"))):(e.classList.remove("hidden"),n.classList.add("hidden"),i.classList.add("hidden"),H==="admin-view"&&B("explore-view"))}document.addEventListener("DOMContentLoaded",async()=>{xe(),ee(),v=await Be(),$();const e=document.getElementById("footer-time-display");e&&(e.textContent=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})),document.querySelectorAll(".nav-link").forEach(n=>{n.addEventListener("click",s=>{const a=s.currentTarget.getAttribute("data-target");B(a)})}),document.getElementById("nav-logo").addEventListener("click",()=>{B("explore-view")}),Se(),De(),B("explore-view"),lucide.createIcons()});function xe(){const e=document.getElementById("theme-toggle-btn");(localStorage.getItem("riderent_theme")||"dark")==="dark"?document.body.classList.add("dark-theme"):document.body.classList.remove("dark-theme"),e.addEventListener("click",()=>{document.body.classList.toggle("dark-theme");const s=document.body.classList.contains("dark-theme")?"dark":"light";localStorage.setItem("riderent_theme",s)})}function B(e){if(H=e,document.querySelectorAll(".nav-link").forEach(n=>{n.getAttribute("data-target")===e?n.classList.add("active"):n.classList.remove("active")}),document.querySelectorAll(".app-view").forEach(n=>{n.id===e?n.classList.add("active"):n.classList.remove("active")}),e==="explore-view")I();else if(e==="bookings-view")R();else if(e==="admin-view"){const n=document.getElementById("admin-authorized-content"),s=document.getElementById("admin-unauthorized-content");v&&v.role==="Admin"?(n.classList.remove("hidden"),s.classList.add("hidden"),S()):(n.classList.add("hidden"),s.classList.remove("hidden"),lucide.createIcons())}}function Se(){document.getElementById("search-input").addEventListener("input",I),document.getElementById("price-filter").addEventListener("input",s=>{document.getElementById("price-slider-value").textContent=s.target.value,I()}),document.getElementById("fuel-filter").addEventListener("change",I),document.getElementById("transmission-filter").addEventListener("change",I),document.getElementById("sort-select").addEventListener("change",I);const e=document.querySelectorAll("#category-filter-pills .pill");e.forEach(s=>{s.addEventListener("click",a=>{e.forEach(t=>t.classList.remove("active")),a.currentTarget.classList.add("active"),I()})}),document.getElementById("btn-clear-filters").addEventListener("click",()=>{document.getElementById("search-input").value="",document.getElementById("price-filter").value=450,document.getElementById("price-slider-value").textContent=450,document.getElementById("fuel-filter").value="all",document.getElementById("transmission-filter").value="all",document.getElementById("sort-select").value="recommended",e.forEach(s=>s.classList.remove("active")),document.querySelector('#category-filter-pills [data-category="all"]').classList.add("active"),document.getElementById("hero-start-date").value="",document.getElementById("hero-end-date").value="",p={start:"",end:""},I()});const n=new Date().toISOString().split("T")[0];document.getElementById("hero-start-date").min=n,document.getElementById("hero-end-date").min=n,document.getElementById("hero-start-date").addEventListener("change",s=>{document.getElementById("hero-end-date").min=s.target.value,p.start=s.target.value}),document.getElementById("hero-end-date").addEventListener("change",s=>{p.end=s.target.value}),document.getElementById("hero-search-btn").addEventListener("click",()=>{if(!p.start||!p.end){alert("Please select both Pickup and Return dates to filter availability.");return}I()})}function I(){const e=x(),n=document.getElementById("search-input").value.toLowerCase(),s=document.querySelector("#category-filter-pills .pill.active").getAttribute("data-category"),a=parseFloat(document.getElementById("price-filter").value),t=document.getElementById("fuel-filter").value,i=document.getElementById("transmission-filter").value,r=document.getElementById("sort-select").value;let l=e.filter(o=>{const c=o.brand.toLowerCase().includes(n)||o.model.toLowerCase().includes(n)||o.description.toLowerCase().includes(n),h=s==="all"||o.category===s,f=o.price<=a,E=t==="all"||o.fuel===t,L=i==="all"||o.transmission===i;let m=!0;return p.start&&p.end&&(m=K(o.id,p.start,p.end)),c&&h&&f&&E&&L&&m});r==="price-low"?l.sort((o,c)=>o.price-c.price):r==="price-high"?l.sort((o,c)=>c.price-o.price):r==="rating"&&l.sort((o,c)=>c.rating-o.rating),document.getElementById("cars-count-val").textContent=l.length;const d=document.getElementById("cars-catalog-grid");if(d.innerHTML="",l.length===0){d.innerHTML=`
      <div class="empty-state-card col-span-full" style="grid-column: 1 / -1; padding: 48px; text-align: center; color: var(--text-secondary);">
        <i data-lucide="info" style="width: 48px; height: 48px; margin-bottom: 16px; color: var(--accent-primary);"></i>
        <h3>No cars found matching filters</h3>
        <p>Try refining your filters, expanding your price range, or searching for other dates.</p>
      </div>
    `,lucide.createIcons();return}l.forEach(o=>{const c=document.createElement("div");c.className="car-card";let h="";p.start&&p.end&&(h='<span class="badge badge-confirmed" style="position: absolute; bottom: 12px; right: 12px;">Available</span>'),c.innerHTML=`
      <div class="car-image-container">
        <img src="${o.image}" alt="${o.brand} ${o.model}" loading="lazy">
        <span class="car-badge">${o.category}</span>
        <span class="car-rating-badge"><i data-lucide="star" style="width: 12px; height: 12px; fill: #fbbf24;"></i> ${o.rating.toFixed(1)}</span>
        ${h}
      </div>
      <div class="car-card-body">
        <div class="car-card-header">
          <span class="car-brand">${o.brand}</span>
          <h3 class="car-title">${o.model}</h3>
        </div>
        <div class="car-specs-strip">
          <div class="spec-item">
            <i data-lucide="fuel"></i>
            <span>${o.fuel}</span>
          </div>
          <div class="spec-item">
            <i data-lucide="gauge"></i>
            <span>${o.transmission}</span>
          </div>
          <div class="spec-item">
            <i data-lucide="users"></i>
            <span>${o.seats} Seats</span>
          </div>
        </div>
        <div class="car-card-footer">
          <div class="car-price-unit">
            <strong>$${o.price}</strong> / day
          </div>
          <button class="btn btn-primary btn-sm btn-view-details" data-car-id="${o.id}">
            View Details <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
          </button>
        </div>
      </div>
    `,c.querySelector(".btn-view-details").addEventListener("click",()=>{ke(o)}),d.appendChild(c)}),lucide.createIcons()}function W(e,n,s){const a=Z(e);if(s.textContent=a.length,n.innerHTML="",a.length===0){n.innerHTML=`
      <div style="padding: 24px; text-align: center; color: var(--text-secondary); background-color: var(--bg-secondary); border-radius: var(--border-radius-md); border: 1px dashed var(--border-color); grid-column: 1 / -1; width:100%;">
        <i data-lucide="message-square" style="width: 32px; height: 32px; margin-bottom: 8px; color: var(--text-muted);"></i>
        <p style="font-size:0.85rem;">No reviews yet for this vehicle. Be the first to write one!</p>
      </div>
    `,lucide.createIcons();return}[...a].sort((i,r)=>new Date(r.date).getTime()-new Date(i.date).getTime()).forEach(i=>{const r=document.createElement("div");r.className="review-card";let l="";for(let c=1;c<=5;c++)c<=i.rating?l+='<i data-lucide="star" style="width: 14px; height: 14px; fill: #fbbf24; color: #fbbf24;"></i>':l+='<i data-lucide="star" style="width: 14px; height: 14px; color: var(--text-muted);"></i>';const d=w(i.date.split("T")[0]),o=i.userName?i.userName.charAt(0):"U";r.innerHTML=`
      <div class="review-card-header">
        <div class="review-user-info">
          <div class="user-avatar-initial">${o}</div>
          <div class="review-user-details">
            <span class="review-user-name">${i.userName}</span>
            <span class="review-date">${d}</span>
          </div>
        </div>
        <div class="review-stars">
          ${l}
        </div>
      </div>
      <p class="review-comment">${i.comment}</p>
    `,n.appendChild(r)}),lucide.createIcons()}function ke(e){b=e;const n=document.getElementById("car-details-modal"),s=document.getElementById("detail-modal-content");let a=p.start||"",t=p.end||"";const i=Z(e.id);s.innerHTML=`
    <!-- Top Details Grid -->
    <div class="detail-modal-grid">
      <!-- Left Column Image -->
      <div class="detail-image-section">
        <img src="${e.image}" alt="${e.brand} ${e.model}">
      </div>
      
      <!-- Right Column Information -->
      <div class="detail-info-section">
        <span class="detail-brand">${e.brand}</span>
        <h2 class="detail-title">${e.model} (${e.year})</h2>
        <p class="detail-desc">${e.description||"Indulge in premium comfort and top-tier handling. Perfect for weekend getaways, business trips, or making a grand entrance."}</p>
        
        <div class="detail-specs-grid">
          <div class="detail-spec-pill">
            <i data-lucide="fuel"></i>
            <div class="detail-spec-info">
              <label>Fuel Type</label>
              <span>${e.fuel}</span>
            </div>
          </div>
          <div class="detail-spec-pill">
            <i data-lucide="gauge"></i>
            <div class="detail-spec-info">
              <label>Gearbox</label>
              <span>${e.transmission}</span>
            </div>
          </div>
          <div class="detail-spec-pill">
            <i data-lucide="users"></i>
            <div class="detail-spec-info">
              <label>Capacity</label>
              <span>${e.seats} Passengers</span>
            </div>
          </div>
          <div class="detail-spec-pill">
            <i data-lucide="star" style="color: #fbbf24;"></i>
            <div class="detail-spec-info">
              <label>Rating</label>
              <span id="detail-modal-rating-text">${e.rating.toFixed(1)} / 5.0</span>
            </div>
          </div>
        </div>

        <!-- Availability Date Checker Widget -->
        <div class="modal-availability-checker">
          <div class="availability-title">
            <i data-lucide="calendar"></i> Check Rental Dates
          </div>
          <div class="availability-inputs">
            <div style="flex: 1;">
              <label style="font-size: 0.75rem; color: var(--text-secondary); display:block; margin-bottom:4px;">Pickup</label>
              <input type="date" id="modal-start-date" class="form-control" value="${a}">
            </div>
            <div style="flex: 1;">
              <label style="font-size: 0.75rem; color: var(--text-secondary); display:block; margin-bottom:4px;">Return</label>
              <input type="date" id="modal-end-date" class="form-control" value="${t}">
            </div>
          </div>

          <div id="modal-date-feedback" class="availability-feedback hidden"></div>

          <button class="btn btn-primary btn-block btn-lg" id="btn-proceed-checkout" disabled>
            Rent For $${e.price}/Day
          </button>
        </div>
      </div>
    </div>

    <!-- Full Width Reviews Section -->
    <div class="detail-reviews-section">
      <div class="reviews-header-row">
        <h3><i data-lucide="message-square" style="color:var(--accent-primary);"></i> Customer Reviews (<span id="modal-reviews-count">${i.length}</span>)</h3>
      </div>
      
      <div class="reviews-layout">
        <!-- Left: Reviews list -->
        <div class="reviews-list-col">
          <div class="reviews-list" id="modal-reviews-list-container">
            <!-- Dynamically populated -->
          </div>
        </div>

        <!-- Right: Submit Review Form -->
        <div class="review-form-col">
          <div class="review-form-card">
            <h4>Share Your Experience</h4>
            <p>Tell others what you think about renting this vehicle.</p>
            
            <form id="details-add-review-form">
              <div class="form-group">
                <label class="required-field">Your Rating</label>
                <div class="star-rating-selector" id="star-rating-buttons">
                  <button type="button" class="star-btn active" data-value="1" title="1 Star"><i data-lucide="star"></i></button>
                  <button type="button" class="star-btn active" data-value="2" title="2 Stars"><i data-lucide="star"></i></button>
                  <button type="button" class="star-btn active" data-value="3" title="3 Stars"><i data-lucide="star"></i></button>
                  <button type="button" class="star-btn active" data-value="4" title="4 Stars"><i data-lucide="star"></i></button>
                  <button type="button" class="star-btn active" data-value="5" title="5 Stars"><i data-lucide="star"></i></button>
                </div>
                <input type="hidden" id="review-input-rating" value="5">
              </div>

              <div class="form-group">
                <label for="review-input-name" class="required-field">Your Name</label>
                <input type="text" id="review-input-name" class="form-control" placeholder="Jane Doe" required>
              </div>

              <div class="form-group">
                <label for="review-input-comment" class="required-field">Comments</label>
                <textarea id="review-input-comment" class="form-control" rows="3" placeholder="Tell us about performance, cleanliness..." required></textarea>
              </div>

              <button type="submit" class="btn btn-secondary btn-block">Submit Review</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;const r=document.getElementById("modal-start-date"),l=document.getElementById("modal-end-date"),d=new Date().toISOString().split("T")[0];r.min=d,l.min=d,a&&(l.min=a);const o=()=>{const u=r.value,g=l.value,y=document.getElementById("modal-date-feedback"),C=document.getElementById("btn-proceed-checkout");if(!u||!g){y.classList.add("hidden"),C.disabled=!0;return}if(new Date(u)>new Date(g)){y.classList.remove("hidden"),y.className="availability-feedback conflict",y.innerHTML='<i data-lucide="alert-triangle"></i> Return date cannot be before pickup date!',C.disabled=!0,lucide.createIcons();return}const G=K(e.id,u,g);y.classList.remove("hidden"),G?(y.className="availability-feedback available",y.innerHTML='<i data-lucide="check-circle-2"></i> Excellent! This vehicle is available.',C.disabled=!1,p.start=u,p.end=g,document.getElementById("hero-start-date").value=u,document.getElementById("hero-end-date").value=g):(y.className="availability-feedback conflict",y.innerHTML='<i data-lucide="x-circle"></i> Regret! Already reserved during these dates.',C.disabled=!0),lucide.createIcons()};r.addEventListener("change",u=>{l.min=u.target.value,o()}),l.addEventListener("change",o),o();const c=document.getElementById("modal-reviews-list-container"),h=document.getElementById("modal-reviews-count");W(e.id,c,h);const f=document.querySelectorAll("#star-rating-buttons .star-btn"),E=document.getElementById("review-input-rating"),L=u=>{f.forEach(g=>{parseInt(g.getAttribute("data-value"))<=u?g.classList.add("active"):g.classList.remove("active")})};f.forEach(u=>{u.addEventListener("click",()=>{const g=parseInt(u.getAttribute("data-value"));E.value=g,L(g)}),u.addEventListener("mouseenter",()=>{const g=parseInt(u.getAttribute("data-value"));f.forEach(y=>{parseInt(y.getAttribute("data-value"))<=g?y.classList.add("hovered"):y.classList.remove("hovered")})}),u.addEventListener("mouseleave",()=>{f.forEach(g=>g.classList.remove("hovered"))})});const m=document.getElementById("details-add-review-form");m.addEventListener("submit",u=>{u.preventDefault();const g=document.getElementById("review-input-name").value.trim(),y=document.getElementById("review-input-comment").value.trim(),C=parseInt(E.value);ve({carId:e.id,userName:g,comment:y,rating:C}),m.reset(),E.value=5,L(5),W(e.id,c,h);const J=x().find(re=>re.id===e.id);J&&(document.getElementById("detail-modal-rating-text").textContent=`${J.rating.toFixed(1)} / 5.0`),I()}),document.getElementById("btn-proceed-checkout").addEventListener("click",()=>{n.classList.add("hidden"),v?V():(T=e,document.getElementById("auth-modal").classList.remove("hidden"))}),n.classList.remove("hidden"),lucide.createIcons()}function V(){const e=document.getElementById("checkout-modal"),n=document.getElementById("checkout-summary-details"),s=b.price,a=ie(p.start,p.end),t=s*a,i=25,r=Math.round((t+i)*.08),l=t+i+r;document.getElementById("checkout-payment-form").reset(),v?(document.getElementById("checkout-name").value=v.name,document.getElementById("checkout-name").disabled=!0,document.getElementById("checkout-email").value=v.email,document.getElementById("checkout-email").disabled=!0):(document.getElementById("checkout-name").disabled=!1,document.getElementById("checkout-email").disabled=!1),n.innerHTML=`
    <h2>Booking Summary</h2>
    
    <div class="summary-vehicle-card">
      <div class="summary-thumb">
        <img src="${b.image}" alt="${b.brand} ${b.model}">
      </div>
      <div class="summary-name">
        <span>${b.category}</span>
        <h4>${b.brand} ${b.model}</h4>
      </div>
    </div>

    <div class="summary-dates-card">
      <div class="summary-date-row">
        <span>Pickup:</span>
        <strong>${w(p.start)}</strong>
      </div>
      <div class="summary-date-row">
        <span>Return:</span>
        <strong>${w(p.end)}</strong>
      </div>
      <div class="summary-date-row">
        <span>Duration:</span>
        <strong>${a} ${a>1?"Days":"Day"}</strong>
      </div>
    </div>

    <div class="pricing-table">
      <div class="price-row">
        <span>Daily Rental:</span>
        <span>$${s} x ${a} days</span>
      </div>
      <div class="price-row">
        <span>Service Fee:</span>
        <span>$${i.toFixed(2)}</span>
      </div>
      <div class="price-row">
        <span>Taxes & VAT (8%):</span>
        <span>$${r.toFixed(2)}</span>
      </div>
      <div class="price-row total">
        <span>Estimated Total:</span>
        <span>$${l.toFixed(2)}</span>
      </div>
    </div>

    <div class="guarantee-note">
      <i data-lucide="shield-check"></i>
      <div>
        <strong>Best Price Guaranteed</strong>
        <p style="margin-top: 4px; font-size: 0.75rem; line-height:1.3;">RideRent guarantees the highest security standards. The reservation will be finalized instantly.</p>
      </div>
    </div>
  `,e.classList.remove("hidden"),lucide.createIcons()}function Ce(e,n,s,a){const t=document.getElementById("transaction-loading-modal"),i=document.getElementById("transaction-processing-state"),r=document.getElementById("transaction-success-state"),l=document.getElementById("transaction-receipt-details");t.classList.remove("hidden"),i.classList.remove("hidden"),r.classList.add("hidden");const d=ie(p.start,p.end),o=b.price*d,c=25,h=Math.round((o+c)*.08),f=o+c+h,E=`booking-${Math.floor(1e5+Math.random()*9e5)}`,L={id:E,carId:b.id,carName:`${b.brand} ${b.model}`,userEmail:n.trim().toLowerCase(),userName:e,startDate:p.start,endDate:p.end,totalDays:d,totalPrice:f,status:"Confirmed",paymentStatus:"Paid",paymentMethod:a};setTimeout(()=>{ge(L),l.innerHTML=`
      <div class="receipt-title">
        <span>TRANSACTION RECEIPT</span>
        <span>ID: ${E}</span>
      </div>
      <div class="receipt-row">
        <span>Vehicle:</span>
        <strong>${b.brand} ${b.model}</strong>
      </div>
      <div class="receipt-row">
        <span>Renter:</span>
        <strong>${e} (${n})</strong>
      </div>
      <div class="receipt-row">
        <span>Rental Period:</span>
        <strong>${w(p.start)} - ${w(p.end)}</strong>
      </div>
      <div class="receipt-row">
        <span>Duration:</span>
        <strong>${d} ${d>1?"Days":"Day"}</strong>
      </div>
      <div class="receipt-row" style="border-top: 1px dashed var(--border-color); padding-top: 8px; margin-top:8px;">
        <span>Amount Charged:</span>
        <strong class="text-gradient" style="font-size: 1.1rem;">$${f.toFixed(2)}</strong>
      </div>
    `,i.classList.add("hidden"),r.classList.remove("hidden"),document.getElementById("lookup-email-input").value=n.trim().toLowerCase()},1800)}function R(){const e=document.querySelector(".booking-lookup-card"),n=document.querySelector(".lookup-form-row"),s=document.getElementById("lookup-email-input"),a=document.getElementById("lookup-results-section"),t=document.getElementById("customer-bookings-list");let i="";if(v)i=v.email.trim().toLowerCase(),e.querySelector("h3").innerHTML='<i data-lucide="check-circle-2" style="color:var(--success);"></i> Secure Personal Rentals',e.querySelector("p").innerHTML=`Logged in as <strong class="text-gradient">${v.name} (${v.email})</strong>. Managing your premium vehicle reservations.`,n.classList.add("hidden");else{i=s.value.trim().toLowerCase(),e.querySelector("h3").innerHTML='<i data-lucide="search"></i> Locate Your Rentals',e.querySelector("p").innerHTML='Enter the email address you used to book your car to view details and history. Or <a href="#" id="bookings-signin-link" style="color:var(--accent-primary);font-weight:600;text-decoration:none;">Sign In</a> for instant access.',n.classList.remove("hidden");const d=document.getElementById("bookings-signin-link");if(d&&d.addEventListener("click",o=>{o.preventDefault(),document.getElementById("auth-modal").classList.remove("hidden")}),!i){a.classList.add("hidden"),lucide.createIcons();return}}const l=k().filter(d=>d.userEmail===i);if(a.classList.remove("hidden"),document.getElementById("searched-email-text").textContent=i,t.innerHTML="",l.length===0){t.innerHTML=`
      <div class="empty-state-card col-span-full" style="grid-column: 1 / -1; padding: 32px; text-align: center; color: var(--text-secondary); width:100%;">
        <i data-lucide="frown" style="width: 42px; height: 42px; margin-bottom: 12px; color: var(--text-muted);"></i>
        <h4>No booking logs found</h4>
        <p>We couldn't find any rentals associated with that email. Make sure it's spelt correctly.</p>
      </div>
    `,lucide.createIcons();return}l.sort((d,o)=>new Date(o.startDate).getTime()-new Date(d.startDate).getTime()),l.forEach(d=>{const o=document.createElement("div");o.className="booking-card";let c="";const h=d.status!=="Cancelled"&&d.status!=="Completed";h&&(c=`<button class="btn btn-secondary btn-sm btn-cancel-booking" data-booking-id="${d.id}">Cancel Booking</button>`),o.innerHTML=`
      <div class="booking-card-header">
        <div>
          <span class="booking-id-tag">ID: ${d.id}</span>
          <h4>${d.carName}</h4>
        </div>
        <span class="badge badge-${d.status.toLowerCase()}">${d.status}</span>
      </div>
      <div class="booking-meta-row">
        <div class="meta-item">
          <label>Pickup Date</label>
          <span>${w(d.startDate)}</span>
        </div>
        <div class="meta-item">
          <label>Return Date</label>
          <span>${w(d.endDate)}</span>
        </div>
      </div>
      <div class="booking-financials">
        <div class="financial-label">
          Total cost (${d.totalDays} days)<br>
          <span class="badge badge-${d.paymentStatus.toLowerCase()}" style="margin-top: 4px;">${d.paymentStatus}</span>
        </div>
        <div class="financial-amount">$${d.totalPrice}</div>
      </div>
      <div class="booking-card-footer">
        ${c}
      </div>
    `,h&&o.querySelector(".btn-cancel-booking").addEventListener("click",()=>{confirm("Are you sure you want to cancel this booking?")&&(q(d.id,"Cancelled"),R())}),t.appendChild(o)}),lucide.createIcons()}function S(){const e=ye();document.getElementById("stat-earnings").textContent=`$${e.totalEarnings.toLocaleString()}`,document.getElementById("stat-active-rentals").textContent=e.activeRentalsCount,document.getElementById("stat-fleet-size").textContent=e.fleetSize,document.getElementById("stat-availability-rate").textContent=`${e.availabilityRate}%`,O==="tab-bookings"?Te():O==="tab-inventory"&&$e()}function Te(){const e=k(),n=document.getElementById("admin-bookings-search").value.toLowerCase(),s=document.getElementById("admin-bookings-table-body");s.innerHTML="";const a=e.filter(t=>t.userEmail.toLowerCase().includes(n)||t.carName.toLowerCase().includes(n)||t.id.toLowerCase().includes(n));if(a.sort((t,i)=>new Date(i.createdAt||i.startDate).getTime()-new Date(t.createdAt||t.startDate).getTime()),a.length===0){s.innerHTML='<tr><td colspan="8" style="text-align: center; color: var(--text-secondary); padding: 32px;">No booking logs found.</td></tr>';return}a.forEach(t=>{const i=document.createElement("tr");let r="";t.status==="Pending"&&(r+=`<button class="btn btn-secondary btn-sm admin-action-btn confirm" title="Confirm Booking" data-id="${t.id}"><i data-lucide="check" style="width:14px;height:14px;color:var(--success);"></i></button>`),t.status!=="Cancelled"&&t.status!=="Completed"&&(r+=`<button class="btn btn-secondary btn-sm admin-action-btn cancel" title="Cancel Booking" data-id="${t.id}"><i data-lucide="x" style="width:14px;height:14px;color:var(--danger);"></i></button>`),t.paymentStatus==="Unpaid"&&t.status!=="Cancelled"&&(r+=`<button class="btn btn-secondary btn-sm admin-action-btn pay" title="Mark Paid" data-id="${t.id}"><i data-lucide="dollar-sign" style="width:14px;height:14px;color:var(--info);"></i></button>`),r===""?r='<span style="color:var(--text-muted);font-size:0.8rem;">None</span>':r=`<div style="display:flex;gap:4px;">${r}</div>`,i.innerHTML=`
      <td><strong>${t.id}</strong></td>
      <td>
        <div style="display:flex;flex-direction:column;">
          <strong>${t.userName||"Customer"}</strong>
          <span style="font-size:0.75rem;color:var(--text-muted);">${t.userEmail}</span>
        </div>
      </td>
      <td>${t.carName}</td>
      <td>
        <span style="font-size:0.85rem;">${w(t.startDate)} to ${w(t.endDate)}</span><br>
        <span style="font-size:0.75rem;color:var(--text-muted);">${t.totalDays} Days</span>
      </td>
      <td><strong>$${t.totalPrice}</strong></td>
      <td><span class="badge badge-${t.paymentStatus.toLowerCase()}">${t.paymentStatus}</span></td>
      <td><span class="badge badge-${t.status.toLowerCase()}">${t.status}</span></td>
      <td>${r}</td>
    `,i.querySelectorAll(".admin-action-btn").forEach(l=>{l.addEventListener("click",d=>{const o=d.currentTarget,c=o.getAttribute("data-id");o.classList.contains("confirm")?q(c,"Confirmed"):o.classList.contains("cancel")?confirm(`Confirm cancellation of booking ${c}?`)&&q(c,"Cancelled"):o.classList.contains("pay")&&pe(c,"Paid"),S()})}),s.appendChild(i)}),lucide.createIcons()}function $e(){const e=x(),n=document.getElementById("admin-inventory-search").value.toLowerCase(),s=document.getElementById("admin-inventory-table-body");s.innerHTML="";const a=e.filter(t=>t.brand.toLowerCase().includes(n)||t.model.toLowerCase().includes(n)||t.category.toLowerCase().includes(n));if(a.length===0){s.innerHTML='<tr><td colspan="7" style="text-align: center; color: var(--text-secondary); padding: 32px;">No vehicles in fleet.</td></tr>';return}a.forEach(t=>{const i=document.createElement("tr");i.innerHTML=`
      <td>
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${t.image}" alt="${t.brand}" style="width:50px;height:38px;border-radius:4px;object-fit:cover;border:1px solid var(--border-color);">
          <div>
            <strong>${t.brand}</strong>
            <div style="font-size:0.8rem;color:var(--text-muted);">${t.model}</div>
          </div>
        </div>
      </td>
      <td>${t.year}</td>
      <td><span class="badge" style="background-color:var(--bg-tertiary);color:var(--text-primary);border:1px solid var(--border-color);">${t.category}</span></td>
      <td><strong>$${t.price}</strong></td>
      <td>
        <span style="font-size:0.75rem;color:var(--text-muted);">Fuel:</span> <strong>${t.fuel}</strong><br>
        <span style="font-size:0.75rem;color:var(--text-muted);">Gear:</span> <strong>${t.transmission}</strong>
      </td>
      <td>
        <div style="display:flex;align-items:center;gap:4px;color:#fbbf24;font-weight:700;">
          <i data-lucide="star" style="width:12px;height:12px;fill:#fbbf24;"></i> ${t.rating.toFixed(1)}
        </div>
      </td>
      <td>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-secondary btn-sm btn-edit-car" data-car-id="${t.id}" title="Edit Vehicle details"><i data-lucide="edit-3" style="width:14px;height:14px;"></i></button>
          <button class="btn btn-secondary btn-sm btn-delete-car" data-car-id="${t.id}" title="Delete Vehicle"><i data-lucide="trash-2" style="width:14px;height:14px;color:var(--danger);"></i></button>
        </div>
      </td>
    `,i.querySelector(".btn-edit-car").addEventListener("click",()=>{se(t)}),i.querySelector(".btn-delete-car").addEventListener("click",()=>{confirm(`Are you sure you want to delete the ${t.brand} ${t.model} from the fleet registry?`)&&(ue(t.id),S())}),s.appendChild(i)}),lucide.createIcons()}function se(e=null){const n=document.getElementById("car-form-modal"),s=document.getElementById("admin-car-form"),a=document.getElementById("car-modal-title"),t=document.getElementById("car-modal-subtitle");s.reset(),e?(a.textContent="Modify Vehicle Details",t.textContent=`Updating registry record for the ${e.brand} ${e.model}.`,document.getElementById("car-form-id").value=e.id,document.getElementById("car-form-brand").value=e.brand,document.getElementById("car-form-model").value=e.model,document.getElementById("car-form-year").value=e.year,document.getElementById("car-form-category").value=e.category,document.getElementById("car-form-price").value=e.price,document.getElementById("car-form-fuel").value=e.fuel,document.getElementById("car-form-transmission").value=e.transmission,document.getElementById("car-form-seats").value=e.seats,document.getElementById("car-form-image").value=e.image,document.getElementById("car-form-description").value=e.description||""):(a.textContent="Register New Vehicle",t.textContent="Register a premium vehicle to the RideRent fleet registry.",document.getElementById("car-form-id").value=""),n.classList.remove("hidden")}function De(){document.getElementById("btn-close-details-modal").addEventListener("click",()=>{document.getElementById("car-details-modal").classList.add("hidden")}),document.getElementById("btn-close-checkout-modal").addEventListener("click",()=>{document.getElementById("checkout-modal").classList.add("hidden")}),document.getElementById("btn-close-car-modal").addEventListener("click",()=>{document.getElementById("car-form-modal").classList.add("hidden")}),document.getElementById("btn-cancel-car-modal").addEventListener("click",()=>{document.getElementById("car-form-modal").classList.add("hidden")}),document.getElementById("btn-lookup-bookings").addEventListener("click",R),document.getElementById("lookup-email-input").addEventListener("keypress",a=>{a.key==="Enter"&&R()}),document.getElementById("btn-admin-add-car").addEventListener("click",()=>{se(null)}),document.getElementById("admin-bookings-search").addEventListener("input",S),document.getElementById("admin-inventory-search").addEventListener("input",S),document.querySelectorAll(".tab-btn").forEach(a=>{a.addEventListener("click",t=>{document.querySelectorAll(".tab-btn").forEach(r=>r.classList.remove("active")),document.querySelectorAll(".tab-content").forEach(r=>r.classList.remove("active")),t.currentTarget.classList.add("active");const i=t.currentTarget.getAttribute("data-tab");document.getElementById(i).classList.add("active"),O=i,S()})}),document.getElementById("btn-reset-db").addEventListener("click",()=>{confirm("Reset local database? This deletes all current bookings and reverts listings to default cars.")&&(localStorage.removeItem("riderent_cars"),localStorage.removeItem("riderent_bookings"),window.location.reload())}),document.getElementById("admin-car-form").addEventListener("submit",a=>{a.preventDefault();const t=document.getElementById("car-form-id").value,i={brand:document.getElementById("car-form-brand").value.trim(),model:document.getElementById("car-form-model").value.trim(),year:parseInt(document.getElementById("car-form-year").value),category:document.getElementById("car-form-category").value,price:parseFloat(document.getElementById("car-form-price").value),fuel:document.getElementById("car-form-fuel").value,transmission:document.getElementById("car-form-transmission").value,seats:parseInt(document.getElementById("car-form-seats").value),image:document.getElementById("car-form-image").value.trim(),description:document.getElementById("car-form-description").value.trim()};t?(i.id=t,me(i)):(i.rating=5,ce(i)),document.getElementById("car-form-modal").classList.add("hidden"),S()}),document.getElementById("checkout-card-number").addEventListener("input",a=>{let t=a.target.selectionStart,i=a.target.value.replace(/\D/g,""),r="";for(let o=0;o<i.length&&o<16;o++)o>0&&o%4===0&&(r+=" "),r+=i[o];const l=a.target.value.length;a.target.value=r;const d=r.length;t===l&&t>0&&a.target.setSelectionRange(d,d)}),document.getElementById("checkout-card-expiry").addEventListener("input",a=>{let t=a.target.value.replace(/\D/g,"");t.length>2?a.target.value=t.substring(0,2)+"/"+t.substring(2,4):a.target.value=t}),document.getElementById("checkout-card-cvc").addEventListener("input",a=>{a.target.value=a.target.value.replace(/\D/g,"").substring(0,4)}),document.getElementById("checkout-payment-form").addEventListener("submit",a=>{a.preventDefault();const t=document.getElementById("checkout-name").value,i=document.getElementById("checkout-email").value,r=document.getElementById("checkout-card-name").value;document.getElementById("checkout-modal").classList.add("hidden"),Ce(t,i,r,"Credit Card")}),document.getElementById("btn-close-receipt").addEventListener("click",()=>{document.getElementById("transaction-loading-modal").classList.add("hidden"),B("bookings-view")}),document.getElementById("btn-header-login").addEventListener("click",()=>{document.getElementById("auth-modal").classList.remove("hidden"),document.getElementById("signin-error").classList.add("hidden"),document.getElementById("signup-error").classList.add("hidden"),document.getElementById("signin-form").reset(),document.getElementById("signup-form").reset()}),document.getElementById("btn-close-auth-modal").addEventListener("click",()=>{document.getElementById("auth-modal").classList.add("hidden"),T=null}),document.getElementById("btn-header-logout").addEventListener("click",()=>{ne(),v=null,$(),B("explore-view")}),document.querySelectorAll(".auth-tab-btn").forEach(a=>{a.addEventListener("click",t=>{document.querySelectorAll(".auth-tab-btn").forEach(r=>r.classList.remove("active")),document.querySelectorAll(".auth-tab-content").forEach(r=>r.classList.remove("active")),t.currentTarget.classList.add("active");const i=t.currentTarget.getAttribute("data-tab");document.getElementById(i).classList.add("active")})}),document.querySelectorAll(".btn-test-cred").forEach(a=>{a.addEventListener("click",t=>{const i=t.currentTarget.getAttribute("data-email"),r=t.currentTarget.getAttribute("data-pass");document.getElementById("signin-email").value=i,document.getElementById("signin-password").value=r})}),document.getElementById("signin-form").addEventListener("submit",async a=>{a.preventDefault();const t=document.getElementById("signin-email").value,i=document.getElementById("signin-password").value,r=document.getElementById("signin-error");r.classList.add("hidden");try{v=(await ae(t,i)).user,$(),document.getElementById("auth-modal").classList.add("hidden"),T&&(V(),T=null)}catch(l){r.textContent=l.message,r.classList.remove("hidden")}}),document.getElementById("signup-form").addEventListener("submit",async a=>{a.preventDefault();const t=document.getElementById("signup-name").value,i=document.getElementById("signup-email").value,r=document.getElementById("signup-password").value,l=document.getElementById("signup-confirm-password").value,d=document.getElementById("signup-error");if(d.classList.add("hidden"),r!==l){d.textContent="Passwords do not match.",d.classList.remove("hidden");return}try{v=(await Le(t,i,r)).user,$(),document.getElementById("auth-modal").classList.add("hidden"),T&&(V(),T=null)}catch(o){d.textContent=o.message,d.classList.remove("hidden")}}),document.getElementById("btn-denied-login").addEventListener("click",()=>{document.getElementById("auth-modal").classList.remove("hidden"),document.querySelectorAll(".auth-tab-btn").forEach(a=>a.classList.remove("active")),document.querySelectorAll(".auth-tab-content").forEach(a=>a.classList.remove("active")),document.querySelector('.auth-tab-btn[data-tab="signin-tab"]').classList.add("active"),document.getElementById("signin-tab").classList.add("active")}),document.getElementById("btn-denied-home").addEventListener("click",()=>{B("explore-view")})}
