import { useEffect, useRef, useState } from 'react';

function Dolphin({ second = false, fed }: { second?: boolean; fed: boolean }) {
  return <g transform={second ? 'translate(720 35) scale(-0.85 0.85)' : 'translate(45 0)'}>
    <g className={second ? 'dolphin dolphin-two' : 'dolphin'}>
      <path d="M38 126 Q5 115 12 79 Q28 84 46 105 Q15 54 35 47 Q65 68 67 98 Q115 42 174 58 Q198 23 219 30 L214 66 Q260 61 286 97 Q302 103 325 106 Q341 113 326 121 L290 123 Q270 159 217 162 Q143 178 79 145 Z" fill="url(#skin)" stroke="#284e83" strokeWidth="3"/>
      <path d="M85 143 Q180 171 280 127 Q264 160 210 167 Q140 177 85 143" fill="#c2f0f4"/>
      <path d="M190 137 Q182 171 151 190 Q142 166 158 144" fill="#387eb4" stroke="#284e83" strokeWidth="2"/>
      <circle cx="272" cy="97" r="7" fill="#13203b"/><circle cx="274" cy="94" r="2.5" fill="white"/>
      <path className="jaw" d="M281 121 Q305 133 327 121" fill="none" stroke="#233651" strokeWidth="4" strokeLinecap="round"/>
      <g className={fed ? 'shawarma eating' : 'shawarma'} transform="translate(319 111) rotate(-32)">
        <path d="M-14 -13 L-12 53 Q0 63 12 53 L17 -13 Z" fill="#e6b47a" stroke="#a9673a" strokeWidth="2"/>
        <ellipse cy="-13" rx="16" ry="9" fill="#603a25"/><path d="M-13 -14 Q-9 -31 -4 -18 Q3 -32 7 -18 Q14 -28 16 -12" fill="#7acc60"/><circle cx="-5" cy="-16" r="5" fill="#f16653"/><circle cx="8" cy="-12" r="4" fill="#e9c078"/>
        <path d="M-12 18 L13 29 M-12 35 L12 45" stroke="#ab734a" strokeWidth="2"/>
        <path d="M-12 31 L12 31 L10 53 Q0 60 -10 53Z" fill="#f8edda"/>
      </g>
      {fed && <g className="crumbs" fill="#ffd789"><circle cx="334" cy="105" r="4"/><circle cx="347" cy="92" r="3"/><circle cx="351" cy="116" r="5"/><circle cx="339" cy="130" r="3"/></g>}
    </g>
  </g>;
}

function Gull({i}: {i:number}) {
  return <g>
    <animateTransform attributeName="transform" type="translate" from={`-75 ${55+i*32}`} to={`875 ${35+i*32}`} dur={`${12+i*3}s`} begin={`-${i*5}s`} repeatCount="indefinite"/>
    <g stroke="#4b435b" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M0 0 Q-18 -20 -42 -10 Q-20 -5 -5 8Z" fill="#fff9eb"><animateTransform attributeName="transform" type="scale" values="1 1;1 .15;1 -0.65;1 .15;1 1" dur=".85s" repeatCount="indefinite"/></path>
      <path d="M0 0 Q18 -22 42 -10 Q20 -4 5 8Z" fill="#e6e5e8"><animateTransform attributeName="transform" type="scale" values="1 1;1 .15;1 -0.65;1 .15;1 1" dur=".85s" repeatCount="indefinite"/></path>
      <ellipse rx="13" ry="5" fill="#fff9eb"/><circle cx="11" cy="-3" r="5" fill="#fff9eb"/><path d="M15 -4 L23 -1 L15 1Z" fill="#ffd36b"/><circle cx="12" cy="-4" r="1" fill="#333"/>
    </g>
  </g>;
}

function Fish({x,y,color,fed,food}: {x:number;y:number;color:string;fed:boolean;food:'fries'|'borscht'}) {
  return <g transform={`translate(${x} ${y})`}><g>
    <animateTransform attributeName="transform" type="translate" values="0 0;12 -5;0 0;-12 5;0 0" dur="3s" repeatCount="indefinite"/>
    <path d="M-17 0 L-34 -13 L-34 13Z" fill={color}/><ellipse rx="22" ry="13" fill={color}/>
    <circle cx="12" cy="-3" r="4" fill="#17253d"/><circle cx="13" cy="-4" r="1.4" fill="white"/>
    {fed && <g><animateTransform attributeName="transform" type="translate" values="45 -20;18 0;18 0" dur=".8s" fill="freeze"/>{food === 'fries' ? <><rect width="5" height="16" rx="2" fill="#ffd65a" transform="rotate(25)"/><rect x="7" width="5" height="18" rx="2" fill="#ffb83e"/></> : <><ellipse rx="13" ry="5" fill="#e53955"/><path d="M-13 0 Q-10 15 0 15 Q10 15 13 0" fill="#fff0dc"/><circle r="3" fill="#fff5df"/><path d="M-5 -1 L-2 -4 M5 1 L8 -2" stroke="#74c96a" strokeWidth="2"/></>}<animate attributeName="opacity" values="1;1;0" dur="1.5s" fill="freeze"/></g>}
  </g></g>;
}
export default function DolphinParty() {
  const [fries,setFries] = useState(0);
  const [borscht,setBorscht] = useState(0);
  const [food,setFood] = useState<'fries'|'borscht'>('fries');
  const [sound,setSound] = useState(false);
  const [calling,setCalling] = useState(false);
  const audio = useRef<AudioContext|null>(null);
  useEffect(() => {
    if (!sound) return;
    const ctx = audio.current;
    if (!ctx) return;
    const cry = () => {
      if (ctx.state !== 'running') return;
      setCalling(true);
      for (let i=0;i<3;i++) {
        const t=ctx.currentTime+i*.34;
        const osc=ctx.createOscillator(), gain=ctx.createGain(), filter=ctx.createBiquadFilter();
        osc.type='sawtooth';
        osc.frequency.setValueAtTime(950+i*80,t);
        osc.frequency.exponentialRampToValueAtTime(1550,t+.075);
        osc.frequency.exponentialRampToValueAtTime(540,t+.26);
        filter.type='bandpass'; filter.frequency.value=1700; filter.Q.value=1.2;
        gain.gain.setValueAtTime(.001,t);
        gain.gain.exponentialRampToValueAtTime(.08,t+.04);
        gain.gain.exponentialRampToValueAtTime(.001,t+.27);
        osc.connect(filter).connect(gain).connect(ctx.destination);
        osc.start(t); osc.stop(t+.28);
      }
    };
    cry();
    const interval=window.setInterval(cry,6500);
    return ()=>{window.clearInterval(interval); setCalling(false);};
  },[sound]);
  useEffect(()=>{
    if (!calling) return;
    const timeout=window.setTimeout(()=>setCalling(false),1200);
    return ()=>window.clearTimeout(timeout);
  },[calling]);
  useEffect(()=>()=>{if(audio.current) void audio.current.close().catch(()=>{}); audio.current=null;},[]);
  const toggleSound=async()=>{
    if(sound){setSound(false); if(audio.current) await audio.current.suspend(); return;}
    try {audio.current ??= new AudioContext(); await audio.current.resume(); setSound(true);}
    catch {setSound(false);}
  };
  const [fishFed,setFishFed] = useState(false);
  useEffect(() => { if (!fishFed) return; const timer = window.setTimeout(() => setFishFed(false), 1600); return () => window.clearTimeout(timer); }, [fishFed,fries,borscht]);
  const [count,setCount] = useState(0);
  const [fed,setFed] = useState(false);
  useEffect(() => { if (!fed) return; const timer = window.setTimeout(() => setFed(false), 1600); return () => window.clearTimeout(timer); }, [fed,count]);
  return <section className="party" id="dolphins">
    <p className="eyebrow">04 / МОРСЬКИЙ ФЕСТИВАЛЬ</p><h2>Дельфіни. Рибки. Морський фастфуд.</h2>
    <p>Навіть у дельфінів буває перерва на обід. У нашому мультяшному світі!</p>
    <svg className="sea-scene" viewBox="0 0 800 440" role="img" aria-label="Дельфіни з шаурмою, чайки та рибки з картоплею фрі й борщем">
      <defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#292458"/><stop offset="1" stopColor="#fa987b"/></linearGradient><linearGradient id="skin" x2="0" y2="1"><stop stopColor="#8fe4ed"/><stop offset="1" stopColor="#4286c8"/></linearGradient><linearGradient id="sea" x2="0" y2="1"><stop stopColor="#238da3"/><stop offset="1" stopColor="#102d57"/></linearGradient></defs>
      <rect width="800" height="350" fill="url(#sky)"/><circle cx="400" cy="104" r="66" fill="#ffd39a" className="sun"/>
      {Array.from({length:12},(_,i)=><circle key={i} className="sea-star" cx={32+i*65} cy={20+(i*37)%90} r={2+i%3} fill="#fff2ca" style={{animationDelay: (i%5)*0.3+'s'}}/>)}
      {[0,1,2].map(i=><Gull key={i} i={i}/>)}
      {calling && <text x="690" y="25" textAnchor="middle" fill="#fff4bf" fontSize="17">Кря-кря-кря!</text>}
      <path d="M0 208 Q100 181 200 208 T400 208 T600 208 T800 208 V350 H0Z" fill="url(#sea)"/>
      <g transform="translate(0 35)"><Dolphin fed={fed}/><Dolphin second fed={fed}/></g>
      <g className="wave"><path d="M-200 240 Q-100 211 0 240 T200 240 T400 240 T600 240 T800 240 T1000 240 V350 H-200Z" fill="#176b8e" opacity=".88"/><path d="M-200 240 Q-100 211 0 240 T200 240 T400 240 T600 240 T800 240 T1000 240" fill="none" stroke="#a0ebdc" strokeWidth="3"/></g>
      <g className="wave wave-front"><path d="M-200 290 Q-100 267 0 290 T200 290 T400 290 T600 290 T800 290 T1000 290 V350 H-200Z" fill="#123e64"/><path d="M-200 290 Q-100 267 0 290 T200 290 T400 290 T600 290 T800 290 T1000 290" fill="none" stroke="#66c6cb" strokeWidth="2"/></g>
      <rect y="350" width="800" height="90" fill="#123e64"/>
      {["#ffad5b","#ff83b8","#83e9d7","#f6d65c","#b9a0ff"].map((color,i)=><Fish key={`${i}-${fries}-${borscht}`} x={80+i*145} y={365+i%2*35} color={color} fed={fishFed} food={food}/>)}
      {fishFed && <text x="400" y="430" textAnchor="middle" fill="#ffe78f" fontSize="18">{food === 'fries' ? 'ХРУМ-ХРУМ! 🍟' : 'СМАЧНОГО! 🥣'}</text>}
      {fed && <text x="400" y="42" textAnchor="middle" fill="#fff4bf" fontSize="24" fontWeight="bold" className="yum">НЯМ-НЯМ! ♥</text>}
    </svg>
    <div className="party-controls"><button onClick={()=>{setCount(c=>c+2);setFed(true)}}>🌯 Пригостити дельфінів</button><p aria-live="polite">З'їдено шаурми: <strong>{count}</strong>{fed ? ' · Смачного!' : ''}</p></div>
    <div className="party-controls"><button onClick={()=>{setFood('fries');setFries(c=>c+5);setFishFed(true)}}>🍟 Пригостити рибок картоплею фрі</button><p aria-live="polite">Порцій фрі з'їдено: <strong>{fries}</strong>{fishFed && food === 'fries' ? ' · Хрум-хрум!' : ''}</p></div>
    <div className="party-controls" style={{marginTop:12}}><button onClick={()=>{setFood('borscht');setBorscht(c=>c+5);setFishFed(true)}}>🥣 Пригостити рибок борщем</button><p aria-live="polite">Порцій борщу з'їдено: <strong>{borscht}</strong>{fishFed && food === 'borscht' ? ' · Смачного!' : ''}</p></div>
    <div className="party-controls" style={{marginTop:12}}><button aria-pressed={sound} onClick={()=>void toggleSound()}>{sound ? '🔇 Вимкнути голоси чайок' : '🔊 Увімкнути голоси чайок'}</button></div>
    <small>Це фантазія: справжнім дельфінам шаурму, а рибкам картоплю фрі та борщ не дають.</small>
  </section>;
}
