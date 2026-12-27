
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

