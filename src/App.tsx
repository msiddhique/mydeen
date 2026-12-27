
import {useEffect, useMemo, useState} from 'react';
import {Activity, BookOpen, CalendarDays, Check, ChevronLeft, ChevronRight, CircleHelp, Download, Flame, Goal, Heart, Languages, LayoutDashboard, Moon, Plus, Settings, Sparkles, Sun, Trash2, TrendingUp, X} from 'lucide-react';
import {Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis} from 'recharts';

type Habit={id:string;name:string;ml:string;category:string;desc?:string;active:boolean;custom?:boolean;target?:string};
type Records=Record<string,Record<string,boolean>>;
type Reflection={went:string;improve:string;thanks:string;notes:string};

const initial:Habit[]=[
['wake','Wake up at 4:30 AM','പുലർച്ചെ 4:30-ന് ഉണരുക','Fajr & Early Morning'],
['tahajjud','Perform Tahajjud prayer','തഹജ്ജുദ് നമസ്കാരം നിർവഹിക്കുക','Fajr & Early Morning'],
['dua','Make sincere Dua after Tahajjud','തഹജ്ജുദിന് ശേഷം ആത്മാർത്ഥമായി ദുആ ചെയ്യുക','Fajr & Early Morning'],
['fajr','Perform Fajr prayer','സുബ്ഹ് നമസ്കാരം നിർവഹിക്കുക','Fajr & Early Morning'],
['morning','Recite morning Adhkar','പ്രഭാത ദിക്റുകൾ ചൊല്ലുക','Fajr & Early Morning'],
['quran','Recite the Quran for 20 minutes','20 മിനിറ്റ് ഖുർആൻ പാരായണം','Fajr & Early Morning'],
['walk','Exercise or walk for 20 minutes','20 മിനിറ്റ് വ്യായാമം അല്ലെങ്കിൽ നടത്തം','Fajr & Early Morning'],
['duha','Perform Duha prayer','ളുഹാ നമസ്കാരം നിർവഹിക്കുക','Morning & Afternoon'],
['dhuhr','Perform Dhuhr prayer','ളുഹർ നമസ്കാരം നിർവഹിക്കുക','Morning & Afternoon'],
['asr','Perform Asr prayer','അസർ നമസ്കാരം നിർവഹിക്കുക','Morning & Afternoon'],
['evening','Recite evening Adhkar','വൈകുന്നേരത്തെ ദിക്റുകൾ ചൊല്ലുക','Morning & Afternoon'],
['maghrib','Perform Maghrib prayer','മഗ്‌രിബ് നമസ്കാരം നിർവഹിക്കുക','Evening & Maghrib'],
['mulk','Recite Surah Al-Mulk','സൂറത്തുൽ മുൽക് പാരായണം ചെയ്യുക','Evening & Maghrib'],
['yasin','Recite Surah Yasin','സൂറത്ത് യാസീൻ പാരായണം ചെയ്യുക','Evening & Maghrib'],
['waqiah','Recite Surah Al-Waqi’ah','സൂറത്തുൽ വാഖിഅ പാരായണം ചെയ്യുക','Evening & Maghrib'],
['isha','Perform Isha prayer','ഇശാ നമസ്കാരം നിർവഹിക്കുക','Isha & Night'],
['witr','Perform Witr prayer','വിത്ര് നമസ്കാരം നിർവഹിക്കുക','Isha & Night'],
['sleep','Sleep early (around 10 PM)','നേരത്തെ ഉറങ്ങുക (ഏകദേശം രാത്രി 10 മണിക്ക്)','Isha & Night'],
['salawat','Recite Salawat 100 times','100 തവണ സ്വലാത്ത് ചൊല്ലുക','Throughout the Day'],
['istighfar','Recite Istighfar 100 times','100 തവണ ഇസ്തിഗ്ഫാർ ചൊല്ലുക','Throughout the Day'],
['sadaqah','Give Sadaqah or do one good deed','സ്വദഖ നൽകുക അല്ലെങ്കിൽ ഒരു സൽപ്രവൃത്തി ചെയ്യുക','Throughout the Day'],
['parents','Maintain good relations with parents','മാതാപിതാക്കളോടുള്ള ബന്ധം നന്നായി നിലനിർത്തുക','Throughout the Day']
].map(([id,name,ml,category])=>({id,name,ml,category,active:true})) as Habit[];

const tr:any={
en:{dashboard:'Dashboard',today:'Today’s habits',tracker:'30-day tracker',goals:'My goals',progress:'My progress',reflection:'Reflections',settings:'Settings',welcome:'Assalamu Alaikum',subtitle:'A little consistency, a lifetime of barakah.',todayProgress:"Today's progress",completed:'completed',remaining:'remaining',add:'Add new goal',all:'All habits',save:'Save',cancel:'Cancel',daily:'Daily',weekly:'Weekly',custom:'Custom',notes:'Notes',went:'What went well today?',improve:'What could I improve tomorrow?',thanks:'What am I grateful to Allah for today?',total:'Total completed',rate:'30-day completion rate',streak:'Best streak',days:'days',habits:'Habits',done:'Done',empty:'No habits in this category.',quote:'The most beloved deeds to Allah are those that are consistent, even if they are small.',manage:'Build a routine that brings you closer to Allah.',name:'Goal name',description:'Description (optional)',category:'Category',target:'Target',time:'Preferred time',frequency:'Frequency',active:'Active',export:'Export backup',theme:'Dark theme',language:'Language',reset:'Reset tracking data',confirm:'Are you sure? This clears completion history and reflections.',delete:'Delete',close:'Close',reflectionSaved:'Reflection saved locally.'},
ml:{dashboard:'ഡാഷ്ബോർഡ്',today:'ഇന്നത്തെ ശീലങ്ങൾ',tracker:'30 ദിവസത്തെ ട്രാക്കർ',goals:'എന്റെ ലക്ഷ്യങ്ങൾ',progress:'എന്റെ പുരോഗതി',reflection:'ആത്മവിചിന്തനം',settings:'ക്രമീകരണങ്ങൾ',welcome:'അസ്സലാമു അലൈക്കും',subtitle:'ചെറിയ സ്ഥിരത, ജീവിതകാലം മുഴുവൻ ബറകത്ത്.',todayProgress:'ഇന്നത്തെ പുരോഗതി',completed:'പൂർത്തിയായി',remaining:'ബാക്കി',add:'പുതിയ ലക്ഷ്യം ചേർക്കുക',all:'എല്ലാ ശീലങ്ങളും',save:'സേവ് ചെയ്യുക',cancel:'റദ്ദാക്കുക',daily:'ദിവസേന',weekly:'ആഴ്ചതോറും',custom:'ഇഷ്ടാനുസരണം',notes:'കുറിപ്പുകൾ',went:'ഇന്ന് നന്നായി നടന്ന കാര്യങ്ങൾ?',improve:'നാളെ എന്ത് മെച്ചപ്പെടുത്താം?',thanks:'ഇന്ന് അല്ലാഹുവിനോട് എന്തിന് നന്ദി പറയുന്നു?',total:'ആകെ പൂർത്തിയാക്കിയത്',rate:'30 ദിവസത്തെ പൂർത്തീകരണ നിരക്ക്',streak:'ഏറ്റവും മികച്ച തുടർച്ച',days:'ദിവസങ്ങൾ',habits:'ശീലങ്ങൾ',done:'പൂർത്തിയായി',empty:'ഈ വിഭാഗത്തിൽ ശീലങ്ങളൊന്നുമില്ല.',quote:'അല്ലാഹുവിന് ഏറ്റവും പ്രിയപ്പെട്ട കർമ്മങ്ങൾ ചെറുതാണെങ്കിലും സ്ഥിരമായി ചെയ്യുന്നവയാണ്.',manage:'അല്ലാഹുവിലേക്ക് അടുപ്പിക്കുന്ന ദിനചര്യ വളർത്തുക.',name:'ലക്ഷ്യത്തിന്റെ പേര്',description:'വിവരണം (ഐച്ഛികം)',category:'വിഭാഗം',target:'ലക്ഷ്യം',time:'സമയം',frequency:'ആവൃത്തി',active:'സജീവം',export:'ബാക്കപ്പ് എക്സ്പോർട്ട്',theme:'ഡാർക്ക് തീം',language:'ഭാഷ',reset:'ട്രാക്കിംഗ് ഡാറ്റ റീസെറ്റ്',confirm:'ഉറപ്പാണോ? പൂർത്തീകരണ ചരിത്രവും കുറിപ്പുകളും മായ്ക്കും.',delete:'നീക്കം ചെയ്യുക',close:'അടയ്ക്കുക',reflectionSaved:'ആത്മവിചിന്തനം ലോക്കലായി സേവ് ചെയ്തു.'}
};

const todayKey=()=>new Date().toLocaleDateString('en-CA');
const shift=(d:Date,n:number)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x.toLocaleDateString('en-CA')};
const read=<T,>(k:string,f:T):T=>{try{return JSON.parse(localStorage.getItem('mydeen_'+k)||'null')??f}catch{return f}};

export default function App(){
 const [lang,setLang]=useState<'en'|'ml'>(()=>read('lang','en'));
 const [dark,setDark]=useState(()=>read('dark',false));
 const [habits,setHabits]=useState<Habit[]>(()=>read('habits',initial));
 const [records,setRecords]=useState<Records>(()=>read('records',{}));
 const [page,setPage]=useState('dashboard'),[selected,setSelected]=useState(todayKey());
 const [modal,setModal]=useState(false),[filter,setFilter]=useState('All habits');
 const [form,setForm]=useState({name:'',desc:'',category:'Personal goals',target:'',time:'',frequency:'Daily'});
 const [reflections,setReflections]=useState<Record<string,Reflection>>(()=>read('reflections',{}));
 const [toast,setToast]=useState('');

 const [pinHash,setPinHash]=useState<string>(()=>read('pinHash',''));
 const [pinSalt,setPinSalt]=useState<string>(()=>read('pinSalt',''));
 const [locked,setLocked]=useState<boolean>(()=>!!read('pinHash',''));
 const [pinValue,setPinValue]=useState('');
 const [pinMode,setPinMode]=useState<'unlock'|'create'|'confirm'|'change'|'remove'>('unlock');
 const [pendingPin,setPendingPin]=useState('');
 const [pinError,setPinError]=useState('');
 const [showPinPanel,setShowPinPanel]=useState(false);

 const digestPin=async(pin:string,salt:string)=>{
  const bytes=new TextEncoder().encode(salt+':'+pin);
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  return Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join('');
 };

 const savePin=async(pin:string)=>{
  const salt=Array.from(crypto.getRandomValues(new Uint8Array(16))).map(x=>x.toString(16).padStart(2,'0')).join('');
  const hash=await digestPin(pin,salt);
  setPinSalt(salt);
  setPinHash(hash);
  localStorage.setItem('mydeen_pinSalt',JSON.stringify(salt));
  localStorage.setItem('mydeen_pinHash',JSON.stringify(hash));
  setLocked(false);
  setPinValue('');
  setPendingPin('');
  setPinError('');
  setShowPinPanel(false);
  notify('PIN lock enabled on this browser.');
 };

 const verifyPin=async(pin:string)=>{
  const hash=await digestPin(pin,pinSalt);
  if(hash===pinHash){
   setLocked(false);
   setPinValue('');
   setPinError('');
  }else setPinError('Incorrect PIN. Please try again.');
 };

 const removePin=()=>{
  setPinHash('');
  setPinSalt('');
  localStorage.removeItem('mydeen_pinHash');
  localStorage.removeItem('mydeen_pinSalt');
  setLocked(false);
  setShowPinPanel(false);
  setPinValue('');
  setPendingPin('');
  notify('PIN lock disabled.');
 };

 const submitPin=async()=>{
  if(!/^\d{4,8}$/.test(pinValue)){
   setPinError('Enter 4–8 digits.');
   return;
  }
  if(pinMode==='unlock'){
   await verifyPin(pinValue);
   return;
  }
  if(pinMode==='create'||pinMode==='change'){
   setPendingPin(pinValue);
   setPinValue('');
   setPinMode('confirm');
   setPinError('');
   return;
  }
  if(pinMode==='confirm'){
   if(pinValue!==pendingPin){
    setPinError('PINs do not match. Try again.');
    setPinValue('');
    return;
   }
   await savePin(pinValue);
  }
 };

 const t=tr[lang],today=todayKey();

 useEffect(()=>{localStorage.setItem('mydeen_lang',JSON.stringify(lang))},[lang]);
 useEffect(()=>{localStorage.setItem('mydeen_dark',JSON.stringify(dark))},[dark]);
 useEffect(()=>{localStorage.setItem('mydeen_habits',JSON.stringify(habits))},[habits]);
 useEffect(()=>{localStorage.setItem('mydeen_records',JSON.stringify(records))},[records]);
 useEffect(()=>{localStorage.setItem('mydeen_reflections',JSON.stringify(reflections))},[reflections]);

 const active=habits.filter(h=>h.active);
 const completed=active.filter(h=>records[today]?.[h.id]).length;
 const pct=active.length?Math.round(completed/active.length*100):0;

 const toggle=(id:string,date=selected)=>
  setRecords(r=>({...r,[date]:{...r[date],[id]:!r[date]?.[id]}}));

 const days=Array.from({length:30},(_,i)=>shift(new Date(),i-29));

 const dayStats=days.map(d=>{
  const n=active.filter(h=>records[d]?.[h.id]).length;
  return {date:d.slice(5),rate:active.length?Math.round(n/active.length*100):0};
 });

 const total=days.reduce((a,d)=>a+active.filter(h=>records[d]?.[h.id]).length,0);
 const groups=['Fajr & Early Morning','Morning & Afternoon','Evening & Maghrib','Isha & Night','Throughout the Day','Personal goals'];
 const label=(h:Habit)=>lang==='ml'?h.ml:h.name;

 const notify=(s:string)=>{
  setToast(s);
  setTimeout(()=>setToast(''),2400);
 };

 const saveGoal=()=>{
  if(!form.name.trim())return;
  setHabits(h=>[...h,{
   id:'custom_'+Date.now(),
   name:form.name,
   ml:form.name,
   category:form.category,
   desc:form.desc,
   target:form.target,
   active:true,
   custom:true
  }]);
  setForm({name:'',desc:'',category:'Personal goals',target:'',time:'',frequency:'Daily'});
  setModal(false);
 };

 const exportData=()=>{
  const blob=new Blob([JSON.stringify({habits,records,reflections,lang,dark},null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='my-deen-backup.json';
  a.click();
  URL.revokeObjectURL(a.href);
 };

 const nav=[
  ['dashboard',LayoutDashboard,t.dashboard],
  ['today',Check,t.today],
  ['tracker',CalendarDays,t.tracker],
  ['goals',Goal,t.goals],
  ['progress',TrendingUp,t.progress],
  ['reflection',Heart,t.reflection],
  ['settings',Settings,t.settings]
 ] as const;

 return <div className={dark?'app dark':'app'}>
  <aside className="sidebar">
   <div className="brand">
    <div className="brandmark">م</div>
    <div><b>My Deen</b><small>DAILY HABIT TRACKER</small></div>
   </div>
   <div className="navlabel">WORKSPACE</div>
   {nav.map(([id,Icon,title])=>
    <button key={id} className={'navitem '+(page===id?'active':'')} onClick={()=>setPage(id)}>
     <Icon size={18}/><span>{title}</span>
    </button>
   )}
   <div className="sidequote">
    <Sparkles size={17}/>
    <p>{t.quote}</p>
    <small>— Sahih al-Bukhari & Muslim</small>
   </div>
   <button className="langside" onClick={()=>setLang(lang==='en'?'ml':'en')}>
    <Languages size={17}/>{lang==='en'?'മലയാളം':'English'}
   </button>
  </aside>

  <main className="main">
   <header className="topbar">
    <div className="mobilebrand"><span className="brandmark">م</span> My Deen</div>
    <div className="topright">
     <span className="date">{new Date().toLocaleDateString(lang==='ml'?'ml-IN':'en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</span>
     <button className="iconbtn" title="Toggle theme" onClick={()=>setDark(!dark)}>
      {dark?<Sun size={18}/>:<Moon size={18}/>}
     </button>
     <button className="langbtn" onClick={()=>setLang(lang==='en'?'ml':'en')}>
      {lang==='en'?'മലയാളം':'English'}
     </button>
    </div>
   </header>

   <div className="content">
    {page==='dashboard'&&<>
     <div className="welcome">
      <div>
       <div className="eyebrow">YOUR DAILY COMPANION</div>
       <h1>{t.welcome}<span className="gold">.</span></h1>
       <p>{t.subtitle}</p>
      </div>
      <div className="datepill">
       <CalendarDays size={16}/>
       {new Date().toLocaleDateString(lang==='ml'?'ml-IN':'en-US',{month:'short',day:'numeric'})}
      </div>
     </div>

     <div className="hero">
      <div>
       <div className="eyebrow light">A MOMENT FOR YOUR DEEN</div>
       <h2>{t.manage}</h2>
       <p>{t.quote}</p>
      </div>
      <div className="heroornament">۞</div>
     </div>

     <div className="sectionhead">
      <div><h2>{t.todayProgress}</h2><p>Keep showing up, one deed at a time.</p></div>
      <button className="textbtn" onClick={()=>setPage('today')}>View today <ChevronRight size={16}/></button>
     </div>

     <div className="overview">
      <div className="progresscard">
       <div className="ring" style={{background:`conic-gradient(#c6a454 ${pct*3.6}deg,rgba(6,78,59,.10) 0deg)`}}>
        <div className="ringinner"><strong>{pct}%</strong><small>COMPLETE</small></div>
       </div>
       <div>
        <h3>{completed} / {active.length}</h3>
        <p>{t.completed}</p>
        <div className="progressline"><span style={{width:pct+'%'}}/></div>
        <small className="muted">{active.length-completed} {t.remaining}</small>
       </div>
      </div>
      <div className="statcard">
       <div className="staticon"><Flame size={18}/></div>
       <small>30-DAY ACTIVITY</small><strong>{total}</strong><p>{t.total}</p>
      </div>
      <div className="statcard">
       <div className="staticon"><BookOpen size={18}/></div>
       <small>ACTIVE ROUTINE</small><strong>{active.length}</strong><p>{t.habits}</p>
      </div>
     </div>

     <div className="sectionhead">
      <div><h2>{t.today}</h2><p>A gentle checklist for your day.</p></div>
      <button className="primary small" onClick={()=>setPage('today')}>Open checklist <ChevronRight size={15}/></button>
     </div>

     <div className="habitgrid">
      {groups.slice(0,5).map(g=><section className="habitgroup" key={g}>
       <div className="grouphead">
        <span className="groupdot"/><h3>{g}</h3>
        <small>{active.filter(h=>h.category===g).filter(h=>records[today]?.[h.id]).length}/{active.filter(h=>h.category===g).length}</small>
       </div>
       {active.filter(h=>h.category===g).slice(0,4).map(h=>
        <button className={'habitrow '+(records[today]?.[h.id]?'checked':'')} key={h.id} onClick={()=>toggle(h.id,today)}>
         <span className="check">{records[today]?.[h.id]&&<Check size={14}/>}</span>
         <span className="habitname">{label(h)}{h.target&&<small>{h.target}</small>}</span>
        </button>
       )}
      </section>)}
     </div>
    </>}

    {page==='today'&&<>
     <div className="pageintro">
      <div className="eyebrow">YOUR ROUTINE</div>
      <h1>{t.today}</h1>
      <p>{new Date().toLocaleDateString(lang==='ml'?'ml-IN':'en-US',{weekday:'long',month:'long',day:'numeric'})} · {completed} of {active.length} completed</p>
     </div>
     <div className="daybar">
      <div className="dayprogress"><span style={{width:pct+'%'}}/></div><b>{pct}%</b>
     </div>
     <div className="habitgrid full">
      {groups.map(g=><section className="habitgroup" key={g}>
       <div className="grouphead">
        <span className="groupdot"/><h3>{g}</h3>
        <small>{active.filter(h=>h.category===g).filter(h=>records[today]?.[h.id]).length}/{active.filter(h=>h.category===g).length}</small>
       </div>
       {active.filter(h=>h.category===g).map(h=>
        <button className={'habitrow '+(records[today]?.[h.id]?'checked':'')} key={h.id} onClick={()=>toggle(h.id,today)}>
         <span className="check">{records[today]?.[h.id]&&<Check size={14}/>}</span>
         <span className="habitname">{label(h)}{h.desc&&<small>{h.desc}</small>}</span>
         {h.target&&<small className="target">{h.target}</small>}
        </button>
       )}
      </section>)}
     </div>
    </>}

    {page==='tracker'&&<>
     <div className="pageintro">
      <div className="eyebrow">YOUR JOURNEY</div>
      <h1>{t.tracker}</h1>
      <p>Review and update your progress across the last 30 days.</p>
     </div>
     <div className="trackerwrap">
      <div className="trackerhead">
       <b>Habit / date</b>
       <div className="daylabels">
        {days.map(d=><span className={d===today?'isToday':''} key={d}>{new Date(d+'T12:00:00').getDate()}</span>)}
       </div>
      </div>
      {active.map(h=><div className="trackerrow" key={h.id}>
       <span className="trackername">{label(h)}</span>
       <div className="cells">
        {days.map(d=><button aria-label={`${h.name} ${d}`} title={d} key={d} className={'cell '+(records[d]?.[h.id]?'filled':'')+(d===today?' todaycell':'')} onClick={()=>toggle(h.id,d)}>
         {records[d]?.[h.id]&&<Check size={11}/>}
        </button>)}
       </div>
      </div>)}
     </div>
     <p className="hint">Select any cell to correct a past day. Green indicates completed.</p>
    </>}

    {page==='goals'&&<>
     <div className="pageintro split">
      <div>
       <div className="eyebrow">INTENTIONS INTO ACTION</div>
       <h1>{t.goals}</h1>
       <p>Make room for the practices you want to grow.</p>
      </div>
      <button className="primary" onClick={()=>setModal(true)}><Plus size={17}/>{t.add}</button>
     </div>
     <div className="goallist">
      {habits.filter(h=>h.custom||h.category==='Personal goals').map(h=>
       <div className="goalrow" key={h.id}>
        <div className="goalicon"><Goal size={19}/></div>
        <div className="goaltext"><b>{label(h)}</b><small>{h.desc||h.target||h.category}</small></div>
        <button className={'toggle '+(h.active?'on':'')} onClick={()=>setHabits(a=>a.map(x=>x.id===h.id?{...x,active:!x.active}:x))}>{h.active?'Active':'Paused'}</button>
        <button className="iconbtn danger" onClick={()=>setHabits(a=>a.filter(x=>x.id!==h.id))}><Trash2 size={16}/></button>
       </div>
      )}
     </div>
    </>}

    {page==='progress'&&<>
     <div className="pageintro">
      <div className="eyebrow">REFLECT ON YOUR CONSISTENCY</div>
      <h1>{t.progress}</h1>
      <p>Progress is built through small, repeated steps.</p>
     </div>
     <div className="statsgrid">
      <div className="metric"><small>{t.total}</small><strong>{total}</strong><span>across the last 30 days</span></div>
      <div className="metric"><small>{t.rate}</small><strong>{Math.round(total/(Math.max(1,active.length*30))*100)}%</strong><span>of possible habit check-ins</span></div>
      <div className="metric">
       <small>{t.streak}</small>
       <strong>{(()=>{
        let best=0,run=0;
        days.forEach(d=>{
         if(active.length&&active.every(h=>records[d]?.[h.id])){
          run++;best=Math.max(best,run);
         }else run=0;
        });
        return best;
       })()}</strong>
       <span>{t.days} with every active habit done</span>
      </div>
     </div>
     <section className="chartcard">
      <div className="sectionhead">
       <div><h2>Daily completion</h2><p>Percentage of active habits completed each day.</p></div>
      </div>
      <div className="chart">
       <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={dayStats}>
         <defs>
          <linearGradient id="fillRate" x1="0" y1="0" x2="0" y2="1">
           <stop offset="0%" stopColor="#0b7657" stopOpacity={.24}/>
           <stop offset="100%" stopColor="#0b7657" stopOpacity={0}/>
          </linearGradient>
         </defs>
         <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8e6de"/>
         <XAxis dataKey="date" tick={{fontSize:11,fill:'#898b83'}} interval={4}/>
         <YAxis domain={[0,100]} tick={{fontSize:11,fill:'#898b83'}}/>
         <Tooltip/>
         <Area type="monotone" dataKey="rate" stroke="#0b7657" fill="url(#fillRate)" strokeWidth={2.5}/>
        </AreaChart>
       </ResponsiveContainer>
      </div>
     </section>
     <section className="chartcard">
      <h2>Habit consistency</h2>
      {active.map(h=>{
       const n=days.filter(d=>records[d]?.[h.id]).length;
       return <div className="consistency" key={h.id}>
        <span>{label(h)}</span>
        <div className="progressline"><span style={{width:n/30*100+'%'}}/></div>
        <b>{Math.round(n/30*100)}%</b>
       </div>;
      })}
     </section>
    </>}

    {page==='reflection'&&<>
     <div className="pageintro">
      <div className="eyebrow">PAUSE & RECONNECT</div>
      <h1>{t.reflection}</h1>
      <p>Make space to notice, learn and give thanks.</p>
     </div>
     <div className="reflectiondate">
      <button className="iconbtn" onClick={()=>setSelected(shift(new Date(selected+'T12:00:00'),-1))}><ChevronLeft/></button>
      <b>{new Date(selected+'T12:00:00').toLocaleDateString(lang==='ml'?'ml-IN':'en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</b>
      <button className="iconbtn" onClick={()=>setSelected(shift(new Date(selected+'T12:00:00'),1))}><ChevronRight/></button>
     </div>
     <div className="reflectionform">
      {(['went','improve','thanks','notes'] as const).map((k,i)=>
       <label key={k}>
        {i===0?t.went:i===1?t.improve:i===2?t.thanks:t.notes}
        <textarea value={reflections[selected]?.[k]||''} onChange={e=>setReflections(r=>({...r,[selected]:{went:'',improve:'',thanks:'',notes:'',...r[selected],[k]:e.target.value}}))} placeholder="Write a few thoughts..." rows={3}/>
       </label>onChange={e=>setReflections(r=>({
  ...r,
  [selected]: {
    went: '',
    improve: '',
    thanks: '',
    notes: '',
    ...r[selected],
    [k]: e.target.value
  }
}))}
      )}
      <button className="primary" onClick={()=>notify(t.reflectionSaved)}>{t.save}</button>
     </div>
    </>}

    {page==='settings'&&<>
     <div className="pageintro">
      <div className="eyebrow">MAKE IT YOURS</div>
      <h1>{t.settings}</h1>
      <p>Personalise your space and keep your data safe.</p>
     </div>
     <div className="settingslist">
      <div className="settingrow">
       <div><b>{t.language}</b><small>Choose your preferred interface language.</small></div>
       <select value={lang} onChange={e=>setLang(e.target.value as any)}>
        <option value="en">English</option><option value="ml">മലയാളം</option>
       </select>
      </div>
      <div className="settingrow">
       <div><b>{t.theme}</b><small>Switch between light and dark appearance.</small></div>
       <button className={'toggle '+(dark?'on':'')} onClick={()=>setDark(!dark)}>{dark?'On':'Off'}</button>
      </div>
      <div className="settingrow">
       <div><b>{t.export}</b><small>Download habits, check-ins and reflections as JSON.</small></div>
       <button className="outline" onClick={exportData}><Download size={16}/> Export</button>
      </div>
      <div className="settingrow">
       <div><b>Restore default habits</b><small>Re-enable the original routine without deleting history.</small></div>
       <button className="outline" onClick={()=>setHabits(h=>[...initial.map(d=>({...d,active:true})),...h.filter(x=>x.custom)])}>Restore</button>
      </div>
      <div className="settingrow">
       <div><b>Device PIN lock</b><small>Require a 4–8 digit PIN when this website is opened in this browser. This is a convenience lock, not encrypted storage.</small></div>
       <button className="outline" onClick={()=>{
        setPinMode(pinHash?'change':'create');
        setPinValue('');
        setPendingPin('');
        setPinError('');
        setShowPinPanel(true);
       }}>{pinHash?'Change PIN':'Set PIN'}</button>
      </div>
      {pinHash&&<div className="settingrow">
       <div><b>Lock now</b><small>Lock this browser session immediately.</small></div>
       <button className="outline" onClick={()=>{setLocked(true);setPinMode('unlock');setPinValue('')}}>Lock</button>
      </div>}
      {pinHash&&<div className="settingrow">
       <div><b>Remove PIN lock</b><small>Turn off the local PIN screen.</small></div>
       <button className="outline danger" onClick={removePin}>Remove PIN</button>
      </div>}
      <div className="settingrow">
       <div><b>{t.reset}</b><small>{t.confirm}</small></div>
       <button className="outline danger" onClick={()=>{
        if(confirm(t.confirm)){setRecords({});setReflections({})}
       }}>Reset</button>
      </div>
     </div>
    </>}

   </div>
   <footer>Made with intention <span>·</span> May your small deeds grow into lasting goodness.</footer>
  </main>

  <nav className="bottomnav">
   {nav.slice(0,5).map(([id,Icon,title])=>
    <button key={id} className={page===id?'active':''} onClick={()=>setPage(id)}>
     <Icon size={19}/><small>{title}</small>
    </button>
   )}
  </nav>

  {modal&&<div className="modalback" onClick={()=>setModal(false)}>
   <div className="modal" onClick={e=>e.stopPropagation()}>
    <div className="modalhead">
     <div><div className="eyebrow">A NEW INTENTION</div><h2>{t.add}</h2></div>
     <button className="iconbtn" onClick={()=>setModal(false)}><X/></button>
    </div>
    <label>{t.name}<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} autoFocus/></label>
    <label>{t.description}<input value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})}/></label>
    <div className="formrow">
     <label>{t.category}
      <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
       {['Personal goals',...groups.slice(0,5)].map(x=><option>{x}</option>)}
      </select>
     </label>
     <label>{t.frequency}
      <select value={form.frequency} onChange={e=>setForm({...form,frequency:e.target.value})}>
       <option>Daily</option><option>Weekly</option><option>Custom</option>
      </select>
     </label>
    </div>
    <label>{t.target}<input value={form.target} onChange={e=>setForm({...form,target:e.target.value})} placeholder="e.g. 5 verses, 20 minutes"/></label>
    <label>{t.time}<input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></label>
    <div className="modalactions">
     <button className="outline" onClick={()=>setModal(false)}>{t.cancel}</button>
     <button className="primary" onClick={saveGoal}>{t.save}</button>
    </div>
   </div>
  </div>}

  {showPinPanel&&<div className="modalback" onClick={()=>setShowPinPanel(false)}>
   <div className="modal pinmodal" onClick={e=>e.stopPropagation()}>
    <div className="modalhead">
     <div><div className="eyebrow">DEVICE PRIVACY</div><h2>{pinMode==='confirm'?'Confirm your PIN':pinMode==='change'?'Change device PIN':'Set device PIN'}</h2></div>
     <button className="iconbtn" onClick={()=>setShowPinPanel(false)}><X/></button>
    </div>
    <p className="pinexplain">Choose 4–8 digits. You will need this PIN to unlock My Deen in this browser.</p>
    <input className="pininput" type="password" inputMode="numeric" pattern="[0-9]*" maxLength={8} value={pinValue} onChange={e=>setPinValue(e.target.value.replace(/\D/g,'').slice(0,8))} placeholder="Enter PIN" onKeyDown={e=>{if(e.key==='Enter')void submitPin()}}/>
    <p className="pinerror">{pinError}</p>
    <div className="modalactions">
     <button className="outline" onClick={()=>setShowPinPanel(false)}>{t.cancel}</button>
     <button className="primary" onClick={()=>void submitPin()}>{pinMode==='confirm'?'Confirm':'Continue'}</button>
    </div>
   </div>
  </div>}

  {locked&&<div className="lockscreen">
   <div className="lockcard">
    <div className="brandmark lockmark">م</div>
    <div className="eyebrow">YOUR PRIVATE SPACE</div>
    <h1>My Deen</h1>
    <p>This browser is protected with a device PIN.</p>
    <input className="pininput" type="password" inputMode="numeric" pattern="[0-9]*" maxLength={8} value={pinValue} onChange={e=>setPinValue(e.target.value.replace(/\D/g,'').slice(0,8))} placeholder="Enter PIN" onKeyDown={e=>{if(e.key==='Enter')void submitPin()}}/>
    <p className="pinerror">{pinError}</p>
    <button className="primary" onClick={()=>void submitPin()}>Unlock My Deen</button>
    <small>Your data stays in this browser.</small>
   </div>
  </div>}

  {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
 </div>
}
