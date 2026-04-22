import { useState, useEffect, useRef, ReactNode, CSSProperties } from "react";
import { Analytics } from '@vercel/analytics/react';
import imgHero from "figma:asset/6a5eaee009e11d92d7e4d7e0971f400a988de871.png";
import imgFunctionalEating from "figma:asset/e8676a09ef9a05acce430217a898a5f8cecd2848.png";
import imgHowItWorks from "figma:asset/054b5142265a1d785c3169bad950c7f47f30c302.png";
import imgWhyChoose from "figma:asset/da039118055f3c193ab4aad9e3e8c60539917515.png";
import imgWhoItsFor from "figma:asset/a0e745022717af52582738104e76eb96465ef162.png";
import imgFaq from "figma:asset/d621d61071e1900362322f15466fff5602030463.png";
import imgImageBeTheFirstToEatWithIntentionJoinTheRevlWaitlist from "figma:asset/cf53306f7f3bbcb36e79e8de143e85a024c4e128.png";
import imgRevlLogo from "../imports/revl_logo.png";
import imgLogoMarkGreen from "../imports/revl_logo_mark_green_v3.png";
import imgLogoMarkWhite from "../imports/logo_accent_mark_white.png";

// Colors from your design
const COLORS = { green:"#0b391e", cream:"#e8e4dc", brown:"#874f37", gold:"#e2c175", sage:"#718f78" };
const FONT_URL = "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Montserrat:wght@400;500;600&display=swap";

// Google Apps Script Web App endpoint for waitlist submissions
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby_nJOIv9WqkXJXFQxzoB8Hc_ZFucfppLvcESdqOxB_GktVceNyDW4aRsQ0XXTM3KE/exec";

function injectFonts() {
  if (document.querySelector(`link[href="${FONT_URL}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = FONT_URL;
  document.head.appendChild(link);
}

function Logo({ height=40 }: { height?:number }) {
  return (
    <img src={imgRevlLogo} alt="Revl" style={{ height, width:"auto" }} />
  );
}

function DecorativeIcon({ size=48, light=false, spin=false }: { size?:number; light?:boolean; spin?:boolean }) {
  return (
    <div style={{ width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <img
        src={light ? imgLogoMarkWhite : imgLogoMarkGreen}
        alt=""
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          width: "auto",
          height: "auto",
          display: "block",
          objectFit: "contain",
          animation: spin ? "spin 3s linear infinite" : "none"
        }}
      />
    </div>
  );
}

// Waitlist Form Sequences
const SEQ = ["email","personalize","s1","si1","s2","si2","s3","si3","s4","s5","si4","s6","s7","si5","s8","si6","sdone"];
const Q_NUM: Record<string,number> = { s1:1,s2:2,s3:3,s4:4,s5:5,s6:6,s7:7,s8:8 };
const TOTAL_Q = 8;

const QUESTIONS = [
  { id:"s1", key:"goal", multi:false, label:"Question 1 of 8", title:"What is your main goal?",
    options:["Eat Healthier","Lose Fat","Build Muscle","Improve Energy","Support Longevity","Reduce Meal-Planning Stress"] },
  { id:"s2", key:"frustration", multi:true, label:"Question 2 of 8", title:"What's your biggest frustration with food right now?",
    options:["Meal planning takes too long","I don't know what to buy","Food labels feel confusing","I struggle to hit nutrition goals","I get bored with meals","I want simpler, cleaner options"] },
  { id:"s3", key:"eatStyle", multi:false, label:"Question 3 of 8", title:"Which best describes your eating style?",
    options:["Balanced eating","High-protein focused","Clean ingredients focused","Fitness/performance focused","Mostly intuitive eating","Not sure yet"] },
  { id:"s4", key:"involvement", multi:false, label:"Question 4 of 8", title:"How involved do you want Revl to be?",
    options:["Just give me a plan","Give me a plan and grocery list","Help me choose better store options","Adjust meals based on my goals","As hands-off as possible"] },
  { id:"s5", key:"mealPriority", multi:true, label:"Question 5 of 8", title:"What matters most when choosing meals?",
    options:["High protein","Clean ingredients","Taste","Speed / ease","Budget","Variety"] },
  { id:"s6", key:"grocery", multi:true, label:"Question 6 of 8", title:"Where do you usually grocery shop?",
    options:["Whole Foods","Trader Joe's","Costco","Online","Sprouts","Local grocery store"] },
  { id:"s7", key:"diet", multi:true, optional:true, label:"Question 7 of 8", title:"Any dietary preferences or restrictions?",
    options:["None","Vegetarian","Vegan","Gluten-free","Dairy-free","Other"] },
  { id:"s8", key:"openText", multi:false, optional:true, isText:true, label:"Question 8 of 8",
    title:"What would make Revl feel instantly useful to you?", options:[] },
];

const INSIGHTS = [
  { id:"si1", title:"Lunch has opinions.", body:"What you eat can affect your mood, and balanced meals may help support more stable emotional energy." },
  { id:"si2", title:"Your muscles keep notes.", body:"Post-workout, carbs help refill energy and protein helps support repair." },
  { id:"si3", title:"Your brain is a little picky about fuel.", body:"Nutrient-dense foods can support cleaner thinking and a more even mood." },
  { id:"si4", title:"Your gut prefers the long game.", body:"Fiber slows digestion, supports regularity, and helps keep blood sugar steadier." },
  { id:"si5", title:"Future-you benefits from consistency.", body:"Healthy eating supports long-term wellness and healthy aging." },
  { id:"si6", title:"Thanks for helping us skip the guesswork.", body:"Your answers make it easier to build something that actually fits real life." },
];


function WaitlistForm({ onClose }: { onClose:()=>void }) {
  const [cur, setCur] = useState(0);
  const [answers, setAnswers] = useState<Record<string,string|string[]>>({});
  const [openText, setOpenText] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => { document.body.style.overflow="hidden"; return ()=>{ document.body.style.overflow=""; }; }, []);
  useEffect(() => {
    const h = (e:KeyboardEvent) => { if(e.key==="Escape") onClose(); };
    window.addEventListener("keydown",h); return ()=>window.removeEventListener("keydown",h);
  }, [onClose]);

  const slideId = SEQ[cur];
  const isInsight = slideId.startsWith("si");
  const isDone = slideId === "sdone";
  const isEmail = slideId === "email";
  const isPersonalize = slideId === "personalize";
  const qNum = Q_NUM[slideId] || 0;
  const progress = isDone ? 100 : qNum>0 ? Math.round(((qNum-1)/TOTAL_Q)*100) : 0;

  useEffect(() => {
    if (!isInsight) return;
    const t = setTimeout(() => setCur(c=>Math.min(c+1,SEQ.length-1)), 5000);
    return ()=>clearTimeout(t);
  }, [cur, isInsight]);

  const question = QUESTIONS.find(q=>q.id===slideId);
  const insight = INSIGHTS.find(i=>i.id===slideId);

  const hasAnswer = () => {
    if (!question || question.optional) return true;
    const a = answers[question.key];
    return a && (Array.isArray(a) ? a.length>0 : (a as string).length>0);
  };

  const togglePill = (key:string, val:string, multi:boolean) => {
    if (multi) {
      const prev = (answers[key] as string[]) || [];
      const next = prev.includes(val) ? prev.filter(v=>v!==val) : [...prev,val];
      setAnswers(a=>({...a,[key]:next}));
    } else {
      setAnswers(a=>({...a,[key]:val}));
      setTimeout(()=>setCur(c=>Math.min(c+1,SEQ.length-1)),340);
    }
  };

  const pill = (sel:boolean): CSSProperties => ({
    background:sel?COLORS.green:"white", border:`1.5px solid ${sel?COLORS.green:"rgba(11,57,30,.14)"}`,
    color:sel?"white":"#2a2a2a", fontFamily:"'Montserrat',sans-serif", fontSize:12.5, fontWeight:500,
    padding:"10px 17px", borderRadius:100, cursor:"pointer", transition:"all .2s", userSelect:"none", lineHeight:1.35,
  });

  return (
    <>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div style={{ position:"fixed", inset:0, zIndex:50, background:COLORS.cream, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* Progress */}
        {!isDone && !isEmail && !isPersonalize && (
          <div style={{ height:2, background:"rgba(11,57,30,.04)", flexShrink:0 }}>
            <div style={{ height:"100%", background:COLORS.green, width:`${progress}%`, transition:"width .5s cubic-bezier(.22,1,.36,1)" }}/>
          </div>
        )}
        {/* Header */}
        {!isDone && (
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"15px 28px", borderBottom:`1px solid rgba(11,57,30,.05)`, flexShrink:0 }}>
            <Logo height={30}/>
            <button onClick={onClose} style={{ background:"transparent", border:"none", fontSize:22, color:COLORS.green, opacity:.32, cursor:"pointer", lineHeight:1, padding:4 }}>✕</button>
          </div>
        )}
        {/* Body */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"32px 24px", overflowY:"auto" }}>


          {/* Insight */}
          {isInsight && insight && (
            <div style={{ textAlign:"center", maxWidth:520, padding:"0 32px", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
              <div style={{ marginBottom:36, display:"flex", justifyContent:"center" }}>
                <DecorativeIcon size={120} spin={true} />
              </div>
              <h3 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(24px,4.5vw,32px)", color:COLORS.green, marginBottom:18, lineHeight:1.25, fontWeight:400 }}>{insight.title}</h3>
              <p style={{ fontFamily:"'Montserrat',sans-serif", fontSize:15.5, color:"#4a4a4a", lineHeight:1.75, maxWidth:420, margin:"0 auto" }}>{insight.body}</p>
            </div>
          )}

          {/* Question */}
          {question && (
            <div style={{ width:"100%", maxWidth:500, padding:"0 24px" }}>
              <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(20px,4vw,30px)", color:COLORS.green, lineHeight:1.22, marginBottom:24, fontWeight:400, maxWidth:440 }}>{question.title}</h2>
              {question.optional && <p style={{ fontSize:12.5, color:"#999", marginBottom:18, fontFamily:"'Montserrat',sans-serif" }}>Optional</p>}
              {question.isText ? (
                <>
                  <textarea value={openText} onChange={e=>setOpenText(e.target.value)} placeholder="Type your answer here..."
                    style={{ width:"100%", background:"white", border:"1.5px solid rgba(11,57,30,.14)", borderRadius:12, padding:"15px 17px", fontFamily:"'Montserrat',sans-serif", fontSize:13.5, color:"#2a2a2a", outline:"none", resize:"none", height:92, marginBottom:14 }}/>
                  {openText.length > 0 ? (
                    <div style={{ display:"flex", justifyContent:"flex-end" }}>
                      <button
                        onClick={async ()=>{
                          setAnswers(a=>({...a,openText}));
                          if(slideId==="s8") {
                            try {
                              await fetch(GOOGLE_SCRIPT_URL, {
                                method: 'POST',
                                mode: 'no-cors',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                  email,
                                  completed_quiz: true,
                                  timestamp: new Date().toISOString(),
                                  answers: { ...answers, openText }
                                })
                              });
                            } catch (error) {
                              console.error('Submission failed:', error);
                              alert('Oops! Please try again.');
                            }
                          }
                          setCur(c=>c+1);
                        }}
                        style={{ background:COLORS.green, color:"white", border:"none", fontFamily:"'Montserrat',sans-serif", fontSize:12.5, fontWeight:600, padding:"11px 26px", borderRadius:60, cursor:"pointer", transition:"all 0.2s" }}>
                        {slideId==="s8"?"Submit":"Continue"}
                      </button>
                    </div>
                  ) : (
                    <button style={{ background:"transparent", border:"none", fontSize:11.5, color:"#aaa", cursor:"pointer", display:"block", width:"100%", textAlign:"right", fontFamily:"'Montserrat',sans-serif", padding:"4px 0" }} onClick={async ()=>{
                      if(slideId==="s8") {
                        try {
                          await fetch(GOOGLE_SCRIPT_URL, {
                            method: 'POST',
                            mode: 'no-cors',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              email,
                              completed_quiz: true,
                              timestamp: new Date().toISOString(),
                              answers
                            })
                          });
                        } catch (error) {
                          console.error('Submission failed:', error);
                          alert('Oops! Please try again.');
                        }
                      }
                      setCur(c=>c+1);
                    }}>Skip</button>
                  )}
                </>
              ) : (
                <>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:9, marginBottom:question.optional?16:0 }}>
                    {question.options.map(opt => {
                      const sel = question.multi ? ((answers[question.key] as string[])||[]).includes(opt) : answers[question.key]===opt;
                      return <button key={opt} style={pill(sel)} onClick={()=>togglePill(question.key,opt,question.multi)}>{opt}</button>;
                    })}
                  </div>
                  {question.optional && <button style={{ background:"transparent", border:"none", fontSize:12, color:"#aaa", cursor:"pointer", display:"block", width:"100%", textAlign:"right", fontFamily:"'Montserrat',sans-serif", padding:"4px 0" }} onClick={()=>setCur(c=>c+1)}>Skip</button>}
                </>
              )}
            </div>
          )}

          {/* Email Capture - First Screen */}
          {slideId==="email" && (
            <div style={{ textAlign:"center", maxWidth:460, padding:"0 24px" }}>
              <div style={{ marginBottom:20, display:"flex", justifyContent:"center" }}>
                <DecorativeIcon size={48} />
              </div>
              <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(32px,6vw,48px)", color:COLORS.green, marginBottom:16, fontWeight:400, lineHeight:1.1 }}>Join the waitlist</h2>
              <p style={{ fontFamily:"'Montserrat',sans-serif", fontSize:14.5, color:"#555", lineHeight:1.6, marginBottom:28 }}>Be the first to get early access to Revl.</p>

              <input
                type="email"
                value={email}
                onChange={e=>setEmail(e.target.value)}
                placeholder="Enter your email"
                style={{ width:"100%", maxWidth:380, background:"white", border:"1.5px solid rgba(11,57,30,.14)", borderRadius:12, padding:"14px 18px", fontFamily:"'Montserrat',sans-serif", fontSize:14, color:"#2a2a2a", outline:"none", marginBottom:20, textAlign:"center" }}
              />

              <button
                disabled={!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
                onClick={()=>setCur(c=>c+1)}
                style={{ background:COLORS.green, color:"white", border:"none", fontFamily:"'Montserrat',sans-serif", fontSize:12.5, fontWeight:600, padding:"12px 36px", borderRadius:60, cursor:email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?"pointer":"not-allowed", opacity:email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?1:.3, transition:"all 0.2s", display:"block", margin:"0 auto" }}>
                Continue
              </button>
            </div>
          )}

          {/* Personalize Offer - Optional Quiz */}
          {isPersonalize && (
            <div style={{ textAlign:"center", maxWidth:480, padding:"0 24px" }}>
              <div style={{ marginBottom:20, display:"flex", justifyContent:"center" }}>
                <DecorativeIcon size={64} />
              </div>
              <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(28px,5.5vw,42px)", color:COLORS.green, marginBottom:16, fontWeight:400, lineHeight:1.15 }}>Help us personalize Revl for you</h2>
              <p style={{ fontFamily:"'Montserrat',sans-serif", fontSize:14, color:"#555", lineHeight:1.65, marginBottom:32, maxWidth:400, margin:"0 auto 32px" }}>Answer a few quick questions so we can tailor your experience. Takes less than a minute.</p>

              <div style={{ display:"flex", flexDirection:"column", gap:12, maxWidth:340, margin:"0 auto" }}>
                <button
                  onClick={()=>setCur(c=>c+1)}
                  style={{ background:COLORS.green, color:"white", border:"none", fontFamily:"'Montserrat',sans-serif", fontSize:12.5, fontWeight:600, padding:"12px 32px", borderRadius:60, cursor:"pointer", transition:"all 0.3s" }}>
                  Yes, personalize my experience
                </button>
                <button
                  onClick={async ()=>{
                    try {
                      await fetch(GOOGLE_SCRIPT_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          email,
                          completed_quiz: false,
                          timestamp: new Date().toISOString()
                        })
                      });
                      setCur(SEQ.indexOf("sdone"));
                    } catch (error) {
                      console.error('Submission failed:', error);
                      alert('Oops! Please try again.');
                    }
                  }}
                  style={{ background:"transparent", color:"#888", border:"none", fontFamily:"'Montserrat',sans-serif", fontSize:12, fontWeight:500, padding:"8px", cursor:"pointer" }}>
                  Skip for now
                </button>
              </div>
            </div>
          )}

          {/* Done */}
          {isDone && (
            <div style={{ background:COLORS.green, position:"fixed", inset:0, zIndex:51, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"56px 32px", textAlign:"center" }}>
              <div style={{ marginBottom:32 }}>
                <DecorativeIcon size={96} light={true} />
              </div>
              <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(38px,6.5vw,52px)", color:"white", marginBottom:16, fontWeight:400, lineHeight:1.1 }}>You're in.</h2>
              <p style={{ fontFamily:"'Montserrat',sans-serif", fontSize:14.5, color:"white", opacity:.82, lineHeight:1.6, maxWidth:380, marginBottom:6 }}>Your answers will help shape Revl's first version.</p>
              <p style={{ fontFamily:"'Montserrat',sans-serif", fontSize:13.5, color:"white", opacity:.58, lineHeight:1.55, maxWidth:310 }}>We'll keep you posted as early access opens.</p>
            </div>
          )}
        </div>

        {/* Footer nav */}
        {!isDone && !isInsight && !isEmail && !isPersonalize && question && !question.multi && (
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"15px 28px", borderTop:`1px solid rgba(11,57,30,.05)`, flexShrink:0, background:COLORS.cream }}>
            <button style={{ background:"transparent", border:"none", fontFamily:"'Montserrat',sans-serif", fontSize:12.5, fontWeight:500, color:"#aaa", cursor:"pointer", padding:"6px 0" }}
              onClick={()=>setCur(c=>Math.max(0,c-1))}>← Back</button>
          </div>
        )}

        {!isDone && !isInsight && !isEmail && !isPersonalize && question && question.multi && (
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"15px 28px", borderTop:`1px solid rgba(11,57,30,.05)`, flexShrink:0, background:COLORS.cream }}>
            <button style={{ background:"transparent", border:"none", fontFamily:"'Montserrat',sans-serif", fontSize:12.5, fontWeight:500, color:"#aaa", cursor:"pointer", padding:"6px 0" }}
              onClick={()=>setCur(c=>Math.max(0,c-1))}>← Back</button>
            <button disabled={!hasAnswer()}
              style={{ background:COLORS.green, color:"white", border:"none", fontFamily:"'Montserrat',sans-serif", fontSize:12.5, fontWeight:600, padding:"11px 26px", borderRadius:60, cursor:hasAnswer()?"pointer":"not-allowed", opacity:hasAnswer()?1:.3, transition:"all 0.2s" }}
              onClick={async ()=>{
                if(question?.isText) setAnswers(a=>({...a,openText}));
                // If last question, submit all data
                if(slideId==="s8") {
                  try {
                    await fetch(GOOGLE_SCRIPT_URL, {
                      method: 'POST',
                      mode: 'no-cors',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        email,
                        completed_quiz: true,
                        timestamp: new Date().toISOString(),
                        answers: { ...answers, openText }
                      })
                    });
                  } catch (error) {
                    console.error('Submission failed:', error);
                    alert('Oops! Please try again.');
                  }
                }
                setCur(c=>c+1);
              }}>
              {slideId==="s8"?"Submit":"Continue"}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function Hero({ onJoin }: { onJoin?: () => void }) {
  return (
    <div className="relative w-full" data-name="Hero">
      <img
        alt="Hero section - Food for life"
        className="w-full h-auto block cursor-pointer"
        src={imgHero}
        onClick={onJoin}
      />
    </div>
  );
}

function FunctionalEating({ onJoin }: { onJoin?: () => void }) {
  return (
    <div className="relative w-full bg-[#f7f3ec]" data-name="FunctionalEating">
      <img
        alt="Functional eating for every meal"
        className="w-full h-auto block cursor-pointer"
        src={imgFunctionalEating}
        onClick={onJoin}
      />
    </div>
  );
}

function HowItWorks() {
  return (
    <div className="relative w-full bg-[#f7f3ec]" data-name="HowItWorks">
      <img alt="How it works" className="w-full h-auto block" src={imgHowItWorks} />
    </div>
  );
}

function WhyChoose() {
  return (
    <div className="relative w-full bg-[#874f37]" data-name="WhyChoose">
      <img alt="Why choose Revl" className="w-full h-auto block" src={imgWhyChoose} />
    </div>
  );
}

function WhoItsFor() {
  return (
    <div className="relative w-full bg-[#f7f3ec]" data-name="WhoItsFor">
      <img alt="Who it's for" className="w-full h-auto block" src={imgWhoItsFor} />
    </div>
  );
}

function Faq() {
  return (
    <div className="relative w-full bg-[#0b391e]" data-name="FAQ">
      <img alt="Frequently asked questions" className="w-full h-auto block" src={imgFaq} />
    </div>
  );
}

function FinalCta({ onJoin }: { onJoin: () => void }) {
  return (
    <div className="relative w-full" data-name="FinalCTA">
      <img
        alt="Join the Revl waitlist"
        className="w-full h-auto block cursor-pointer"
        src={imgImageBeTheFirstToEatWithIntentionJoinTheRevlWaitlist}
        onClick={onJoin}
      />

      <div className="bg-[#f7f3ec] py-8">
        <p className="font-['Montserrat',sans-serif] font-normal leading-[20px] text-[#6b6b6b] text-[14px] text-center">
          © 2026 Revl. Built with intention.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    injectFonts();
  }, []);

  const openForm = () => setFormOpen(true);

  return (
    <div className="bg-[#f7f3ec] w-full" data-name="App">
      <Hero onJoin={openForm} />
      <FunctionalEating onJoin={openForm} />
      <HowItWorks />
      <WhyChoose />
      <WhoItsFor />
      <Faq />
      <FinalCta onJoin={openForm} />

      {formOpen && <WaitlistForm onClose={() => setFormOpen(false)} />}
      <Analytics />
    </div>
  );
}
