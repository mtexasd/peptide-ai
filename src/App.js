import { useState, useRef, useEffect } from "react";

const PEPTIDES = [
  { id: 1, name: "BPC-157", category: "Healing & Recovery", aka: "Body Protection Compound", mechanism: "Promotes angiogenesis, upregulates growth hormone receptors, enhances tendon/ligament healing via VEGF pathway.", uses: ["Tendon & ligament repair", "Gut healing (IBD, leaky gut)", "Wound healing", "Anti-inflammatory"], dosing: "200–500 mcg/day", route: ["SubQ", "IM", "Oral"], halfLife: "~4 hours", sideEffects: ["Generally well tolerated", "Mild nausea (rare)", "Dizziness (rare)"], stacks: ["TB-500", "Sermorelin", "IGF-1 LR3"], caution: "Limited human trials; most data from animal studies.", color: "#4ECDC4" },
  { id: 2, name: "TB-500", category: "Healing & Recovery", aka: "Thymosin Beta-4 Fragment", mechanism: "Regulates actin polymerization, promotes cell migration and differentiation, reduces inflammation.", uses: ["Muscle & tendon repair", "Injury recovery", "Reduces scar tissue", "Cardiovascular tissue repair"], dosing: "2–2.5 mg, 2x/week (loading); 1.25 mg/week (maintenance)", route: ["SubQ", "IM"], halfLife: "~2–3 days", sideEffects: ["Fatigue (loading phase)", "Head rush", "Nausea (rare)"], stacks: ["BPC-157", "GHK-Cu", "CJC-1295"], caution: "Banned in professional sports (WADA).", color: "#FF6B9D" },
  { id: 3, name: "Sermorelin", category: "Growth Hormone", aka: "GHRH 1-29", mechanism: "Stimulates pituitary to release endogenous GH; preserves natural GH pulsatility.", uses: ["Anti-aging", "Body composition", "Sleep quality", "Bone density"], dosing: "100–300 mcg before bed", route: ["SubQ"], halfLife: "~10–20 minutes", sideEffects: ["Injection site redness", "Water retention", "Headache", "Flushing"], stacks: ["Ipamorelin", "GHRP-6", "BPC-157"], caution: "Monitor IGF-1 levels. Avoid in active cancer.", color: "#A78BFA" },
  { id: 4, name: "Ipamorelin", category: "Growth Hormone", aka: "GHRP-Ipamorelin", mechanism: "Selective ghrelin mimetic; stimulates GH release with minimal cortisol/prolactin elevation.", uses: ["Lean muscle growth", "Fat loss", "Sleep improvement", "Recovery"], dosing: "100–300 mcg, 1–3x/day", route: ["SubQ", "IM"], halfLife: "~2 hours", sideEffects: ["Mild water retention", "Increased appetite", "Tingling"], stacks: ["CJC-1295", "Sermorelin", "IGF-1 LR3"], caution: "Best dosed on empty stomach for maximal GH pulse.", color: "#F59E0B" },
  { id: 5, name: "CJC-1295", category: "Growth Hormone", aka: "DAC:GRF", mechanism: "Long-acting GHRH analogue; extends GH release via Drug Affinity Complex (DAC) binding.", uses: ["Sustained GH elevation", "Muscle hypertrophy", "Anti-aging", "Fat reduction"], dosing: "1–2 mg/week (with DAC); 100–300 mcg/dose without DAC", route: ["SubQ"], halfLife: "6–8 days (with DAC)", sideEffects: ["Water retention", "Numbness/tingling", "Fatigue"], stacks: ["Ipamorelin", "GHRP-2", "Sermorelin"], caution: "May blunt natural GH pulsatility over time.", color: "#10B981" },
  { id: 6, name: "Semaglutide", category: "Metabolic", aka: "GLP-1 Receptor Agonist", mechanism: "Mimics GLP-1; suppresses appetite via hypothalamic pathways, slows gastric emptying, improves insulin sensitivity.", uses: ["Weight loss", "Type 2 diabetes management", "Cardiovascular protection", "NAFLD"], dosing: "0.25 mg/week (starting), titrate to 2.4 mg/week", route: ["SubQ"], halfLife: "~7 days", sideEffects: ["Nausea", "Vomiting", "Diarrhea", "Constipation", "Pancreatitis (rare)"], stacks: ["Tirzepatide", "BPC-157 (for GI side effects)"], caution: "Black box warning: thyroid C-cell tumors in rodents. Contraindicated in MEN2.", color: "#EF4444" },
  { id: 7, name: "Tirzepatide", category: "Metabolic", aka: "GIP/GLP-1 Dual Agonist", mechanism: "Dual GIP and GLP-1 receptor agonist; superior weight loss vs. GLP-1 mono-agonists.", uses: ["Weight loss", "T2DM", "Metabolic syndrome", "Cardiovascular risk reduction"], dosing: "2.5 mg/week (starting), titrate to 15 mg/week", route: ["SubQ"], halfLife: "~5 days", sideEffects: ["Nausea", "Diarrhea", "Reduced appetite", "Pancreatitis (rare)"], stacks: ["BPC-157 (GI support)", "NAD+"], caution: "Similar thyroid caution as Semaglutide.", color: "#F97316" },
  { id: 8, name: "Epithalon", category: "Longevity", aka: "Epitalon / Epithalamin", mechanism: "Tetrapeptide that activates telomerase, elongates telomeres, regulates melatonin via pineal gland.", uses: ["Telomere extension", "Anti-aging", "Circadian rhythm restoration", "Immune modulation"], dosing: "5–10 mg/day for 10–20 days (cycled)", route: ["SubQ", "IM", "Nasal"], halfLife: "~30 minutes", sideEffects: ["Generally very well tolerated", "Rare: fatigue"], stacks: ["GHK-Cu", "NAD+", "Pinealon"], caution: "Limited long-term human data.", color: "#8B5CF6" },
  { id: 9, name: "GHK-Cu", category: "Longevity", aka: "Copper Peptide GHK-Cu", mechanism: "Stimulates collagen/elastin synthesis, activates antioxidant pathways, promotes wound healing and skin remodeling.", uses: ["Skin rejuvenation", "Hair regrowth", "Wound healing", "Anti-inflammatory"], dosing: "1–2 mg/day (SubQ) or topical 2–5%", route: ["SubQ", "Topical", "IM"], halfLife: "~1 hour", sideEffects: ["Topical: mild redness", "Rare: metallic taste"], stacks: ["Epithalon", "BPC-157", "TB-500"], caution: "Avoid excess dosing — copper toxicity risk at very high doses.", color: "#06B6D4" },
  { id: 10, name: "PT-141", category: "Sexual Health", aka: "Bremelanotide", mechanism: "Melanocortin receptor agonist (MC3R/MC4R); acts centrally to increase sexual arousal.", uses: ["Erectile dysfunction", "Female sexual dysfunction (HSDD)", "Libido enhancement"], dosing: "1–2 mg, 45–60 min before activity", route: ["SubQ", "Intranasal"], halfLife: "~2–3 hours", sideEffects: ["Nausea", "Flushing", "Headache", "Spontaneous erection"], stacks: ["Oxytocin", "Kisspeptin-10"], caution: "Avoid in cardiovascular disease. Can raise blood pressure transiently.", color: "#EC4899" },
  { id: 11, name: "Selank", category: "Cognitive & Mood", aka: "TP-7", mechanism: "Tuftsin analogue; modulates GABA-A receptors, increases BDNF, regulates serotonin/dopamine metabolism.", uses: ["Anxiety reduction", "Cognitive enhancement", "Nootropic", "Immune modulation"], dosing: "250–500 mcg, 1–3x/day", route: ["Intranasal", "SubQ"], halfLife: "~1–3 minutes (but effects last hours)", sideEffects: ["Mild sedation", "Nasal irritation (intranasal)", "Rare: fatigue"], stacks: ["Semax", "Cerebrolysin"], caution: "Developed in Russia; limited Western clinical trials.", color: "#84CC16" },
  { id: 12, name: "Semax", category: "Cognitive & Mood", aka: "ACTH 4-10 Analogue", mechanism: "Increases BDNF and NGF, modulates dopamine/serotonin, enhances neuroplasticity.", uses: ["Cognitive enhancement", "Stroke recovery", "Depression", "ADHD-like symptoms"], dosing: "200–600 mcg/day", route: ["Intranasal"], halfLife: "~20 minutes (effects 8+ hours)", sideEffects: ["Nasal irritation", "Stimulatory effects", "Rare: anxiety"], stacks: ["Selank", "NSI-189", "BPC-157"], caution: "Stimulant-like properties; cycle recommended.", color: "#6366F1" },
  { id: 13, name: "DSIP", category: "Cognitive & Mood", aka: "Delta Sleep Inducing Peptide", mechanism: "Endogenous neuropeptide; modulates delta wave sleep, reduces cortisol, normalizes sleep architecture.", uses: ["Sleep improvement", "Stress reduction", "Pain modulation", "Opiate withdrawal support"], dosing: "100–300 mcg before bed", route: ["SubQ", "Intranasal"], halfLife: "~30 minutes", sideEffects: ["Vivid dreams", "Rare: mild dizziness"], stacks: ["Epithalon", "Selank", "GHRP-2"], caution: "Research chemical; limited clinical data.", color: "#14B8A6" },
  { id: 14, name: "IGF-1 LR3", category: "Growth & Muscle", aka: "Long Arg3 IGF-1", mechanism: "Potent IGF-1 analogue; binds IGF binding proteins poorly, leading to prolonged anabolic activity, muscle hypertrophy and satellite cell activation.", uses: ["Muscle hypertrophy", "Recovery", "Fat loss", "Injury healing"], dosing: "20–100 mcg/day (post-workout)", route: ["SubQ", "IM"], halfLife: "~20–30 hours", sideEffects: ["Hypoglycemia", "Water retention", "Jaw/organ growth (chronic high doses)", "Acromegaly risk"], stacks: ["CJC-1295", "Ipamorelin", "BPC-157"], caution: "Risk of hypoglycemia. Never use near bedtime. Cycle strictly.", color: "#F59E0B" },
  { id: 15, name: "Hexarelin", category: "Growth Hormone", aka: "Examorelin", mechanism: "Potent GHRP; stimulates strong GH pulse, has direct cardiac protective effects.", uses: ["GH release", "Cardiac protection", "Muscle growth", "Recovery"], dosing: "100–200 mcg, 1–3x/day", route: ["SubQ", "IM"], halfLife: "~70 minutes", sideEffects: ["Elevated cortisol/prolactin", "Increased appetite", "Water retention", "Desensitization with prolonged use"], stacks: ["CJC-1295", "Ipamorelin"], caution: "Desensitizes faster than Ipamorelin; cycle 4–8 weeks on/off.", color: "#7C3AED" },
];

const CATEGORIES = ["All", ...Array.from(new Set(PEPTIDES.map(p => p.category)))];

const SYSTEM_PROMPT = `You are PeptideAI, an expert assistant for peptide research, biohacking, and clinical use. You have deep knowledge of all research peptides including BPC-157, TB-500, Sermorelin, Ipamorelin, CJC-1295, Semaglutide, Tirzepatide, Epithalon, GHK-Cu, PT-141, Selank, Semax, DSIP, IGF-1 LR3, Hexarelin, and many others.

You can help with:
- Peptide mechanisms of action
- Dosing protocols and reconstitution guides
- Stacking recommendations
- Side effect profiles
- Research summaries
- Protocol design for specific goals

IMPORTANT DISCLAIMER: Always remind users that most peptides are research compounds, not approved by the FDA for therapeutic use in humans (except where noted). Always recommend consulting a licensed healthcare provider before use. Never provide advice that could replace medical consultation.

Keep responses focused, structured, and educational. Use bullet points when listing items. Be direct and informative.`;

export default function PeptideAI() {
  const [activeTab, setActiveTab] = useState("library");
  const [selectedPeptide, setSelectedPeptide] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "Welcome to PeptideAI. I can help you understand peptide mechanisms, dosing protocols, stacking strategies, and more. What would you like to know?" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [protocol, setProtocol] = useState([]);
  const [protocolGoal, setProtocolGoal] = useState("");
  const [isGeneratingProtocol, setIsGeneratingProtocol] = useState(false);
  const [generatedProtocol, setGeneratedProtocol] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const filteredPeptides = PEPTIDES.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.uses.some(u => u.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const sendChat = async () => {
    if (!chatInput.trim() || isChatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsChatLoading(true);
    try {
      const history = chatMessages.map(m => ({ role: m.role, content: m.content }));
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [...history, { role: "user", content: userMsg }]
        })
      });
      const data = await response.json();
      const reply = data.content?.[0]?.text || "Sorry, I couldn't generate a response.";
      setChatMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setChatMessages(prev => [...prev, { role: "assistant", content: "Connection error. Please try again." }]);
    }
    setIsChatLoading(false);
  };

  const generateProtocol = async () => {
    if (!protocolGoal.trim() || isGeneratingProtocol) return;
    setIsGeneratingProtocol(true);
    setGeneratedProtocol(null);
    const peptideNames = PEPTIDES.map(p => p.name).join(", ");
    const prompt = `User goal: "${protocolGoal}"

Available peptides in our database: ${peptideNames}

Create a structured peptide protocol. Return ONLY valid JSON (no markdown, no backticks) with this structure:
{
  "title": "Protocol name",
  "goal": "Restated goal",
  "duration": "Recommended duration",
  "peptides": [
    {
      "name": "Peptide name",
      "dose": "dose amount",
      "frequency": "how often",
      "timing": "when to take",
      "route": "administration route",
      "rationale": "why this peptide for this goal"
    }
  ],
  "notes": ["Important note 1", "Important note 2"],
  "disclaimer": "Medical disclaimer"
}`;
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are a peptide protocol designer. Return ONLY valid JSON with no markdown formatting, no backticks, no preamble.",
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await response.json();
      const text = data.content?.[0]?.text || "{}";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setGeneratedProtocol(parsed);
    } catch {
      setGeneratedProtocol({ error: "Failed to generate protocol. Please try again." });
    }
    setIsGeneratingProtocol(false);
  };

  return (
    <div style={{ fontFamily: "'DM Mono', 'Courier New', monospace", background: "#0a0a0f", minHeight: "100vh", color: "#e0e0e0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #2a2a3a; border-radius: 2px; }
        .tab-btn { background: none; border: none; cursor: pointer; transition: all 0.2s; }
        .tab-btn:hover { opacity: 0.8; }
        .peptide-card { transition: all 0.2s; cursor: pointer; border: 1px solid #1a1a2e; }
        .peptide-card:hover { border-color: #3a3a5a; transform: translateY(-2px); }
        .cat-pill { cursor: pointer; transition: all 0.15s; border: none; }
        .cat-pill:hover { opacity: 0.85; }
        .send-btn { transition: all 0.15s; }
        .send-btn:hover { opacity: 0.85; transform: scale(1.02); }
        .protocol-add { cursor: pointer; transition: all 0.15s; border: none; }
        .protocol-add:hover { opacity: 0.8; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.3s ease forwards; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        .pulse { animation: pulse 1.4s ease-in-out infinite; }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1a1a2e", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0d0d16" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #4ECDC4, #6366F1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>⬡</div>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em", color: "#fff" }}>PeptideAI</span>
          <span style={{ fontSize: 10, background: "#1a1a2e", color: "#6366F1", padding: "2px 8px", borderRadius: 4, letterSpacing: "0.1em" }}>RESEARCH</span>
        </div>
        <div style={{ fontSize: 11, color: "#4a4a6a", letterSpacing: "0.05em" }}>FOR EDUCATIONAL USE ONLY</div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #1a1a2e", background: "#0d0d16" }}>
        {[["library", "⬡ Library"], ["chat", "◈ AI Assistant"], ["protocol", "◎ Protocol Builder"]].map(([key, label]) => (
          <button key={key} className="tab-btn" onClick={() => setActiveTab(key)} style={{ padding: "14px 24px", fontSize: 13, fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em", color: activeTab === key ? "#4ECDC4" : "#4a4a6a", borderBottom: activeTab === key ? "2px solid #4ECDC4" : "2px solid transparent", marginBottom: -1 }}>
            {label}
          </button>
        ))}
      </div>

      {/* LIBRARY TAB */}
      {activeTab === "library" && (
        <div style={{ padding: 24, maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: 20 }}>
            <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search peptides, uses, categories..." style={{ width: "100%", background: "#12121e", border: "1px solid #1a1a2e", borderRadius: 8, padding: "12px 16px", color: "#e0e0e0", fontSize: 13, fontFamily: "'DM Mono', monospace", outline: "none" }} />
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
            {CATEGORIES.map(cat => (
              <button key={cat} className="cat-pill" onClick={() => setActiveCategory(cat)} style={{ padding: "6px 14px", borderRadius: 20, fontSize: 12, fontFamily: "'DM Mono', monospace", background: activeCategory === cat ? "#4ECDC4" : "#12121e", color: activeCategory === cat ? "#0a0a0f" : "#6a6a8a", border: "1px solid", borderColor: activeCategory === cat ? "#4ECDC4" : "#1a1a2e" }}>
                {cat}
              </button>
            ))}
          </div>
          {selectedPeptide ? (
            <div className="fade-in" style={{ background: "#0d0d16", border: "1px solid #1a1a2e", borderRadius: 12, padding: 28 }}>
              <button onClick={() => setSelectedPeptide(null)} style={{ background: "none", border: "none", color: "#4ECDC4", cursor: "pointer", fontSize: 13, fontFamily: "'DM Mono', monospace", marginBottom: 20 }}>← Back to Library</button>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 24 }}>
                <div style={{ width: 8, height: 64, borderRadius: 4, background: selectedPeptide.color, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 28, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>{selectedPeptide.name}</div>
                  <div style={{ fontSize: 13, color: "#6a6a8a", marginTop: 4 }}>{selectedPeptide.aka}</div>
                  <div style={{ marginTop: 8 }}>
                    <span style={{ fontSize: 11, background: "#1a1a2e", color: selectedPeptide.color, padding: "3px 10px", borderRadius: 4 }}>{selectedPeptide.category}</span>
                  </div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Section title="Mechanism" content={selectedPeptide.mechanism} isText />
                <div style={{ display: "grid", gap: 16 }}>
                  <InfoRow label="Dosing" value={selectedPeptide.dosing} />
                  <InfoRow label="Route" value={selectedPeptide.route.join(", ")} />
                  <InfoRow label="Half-life" value={selectedPeptide.halfLife} />
                </div>
                <Section title="Primary Uses" items={selectedPeptide.uses} color={selectedPeptide.color} />
                <Section title="Side Effects" items={selectedPeptide.sideEffects} color="#EF4444" />
                <Section title="Common Stacks" items={selectedPeptide.stacks} color="#A78BFA" />
                <Section title="⚠ Caution" content={selectedPeptide.caution} isText isWarning />
              </div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
              {filteredPeptides.map(p => (
                <div key={p.id} className="peptide-card fade-in" onClick={() => setSelectedPeptide(p)} style={{ background: "#0d0d16", borderRadius: 10, padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div>
                      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16, color: "#fff", letterSpacing: "-0.01em" }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: "#6a6a8a", marginTop: 2 }}>{p.aka}</div>
                    </div>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: p.color, marginTop: 4 }} />
                  </div>
                  <div style={{ fontSize: 11, color: p.color, background: `${p.color}15`, padding: "3px 8px", borderRadius: 4, display: "inline-block", marginBottom: 12 }}>{p.category}</div>
                  <div style={{ fontSize: 12, color: "#6a6a8a", lineHeight: 1.5 }}>{p.uses.slice(0, 3).map((u, i) => <div key={i}>· {u}</div>)}</div>
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #1a1a2e", fontSize: 11, color: "#4a4a6a" }}>{p.dosing}</div>
                </div>
              ))}
              {filteredPeptides.length === 0 && (
                <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 60, color: "#4a4a6a", fontSize: 13 }}>No peptides found matching your search.</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* CHAT TAB */}
      {activeTab === "chat" && (
        <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 120px)", maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: "24px 0", display: "flex", flexDirection: "column", gap: 16 }}>
            {chatMessages.map((msg, i) => (
              <div key={i} className="fade-in" style={{ display: "flex", gap: 12, alignItems: "flex-start", flexDirection: msg.role === "user" ? "row-reverse" : "row" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: msg.role === "user" ? "#6366F1" : "#4ECDC4", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#0a0a0f", fontWeight: 700, marginTop: 2 }}>
                  {msg.role === "user" ? "U" : "⬡"}
                </div>
                <div style={{ maxWidth: "75%", background: msg.role === "user" ? "#12121e" : "#0d0d16", border: "1px solid", borderColor: msg.role === "user" ? "#2a2a4a" : "#1a1a2e", borderRadius: 10, padding: "12px 16px", fontSize: 13, lineHeight: 1.7, color: "#d0d0e0", whiteSpace: "pre-wrap" }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isChatLoading && (
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#4ECDC4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#0a0a0f", fontWeight: 700 }}>⬡</div>
                <div style={{ background: "#0d0d16", border: "1px solid #1a1a2e", borderRadius: 10, padding: "14px 18px", display: "flex", gap: 4, alignItems: "center" }}>
                  {[0, 0.2, 0.4].map((d, i) => <div key={i} className="pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ECDC4", animationDelay: `${d}s` }} />)}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div style={{ padding: "16px 0", borderTop: "1px solid #1a1a2e" }}>
            <div style={{ display: "flex", gap: 10 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendChat()} placeholder="Ask about dosing, mechanisms, stacks, side effects..." style={{ flex: 1, background: "#0d0d16", border: "1px solid #1a1a2e", borderRadius: 8, padding: "12px 16px", color: "#e0e0e0", fontSize: 13, fontFamily: "'DM Mono', monospace", outline: "none" }} />
              <button className="send-btn" onClick={sendChat} disabled={isChatLoading} style={{ background: "#4ECDC4", border: "none", borderRadius: 8, padding: "12px 20px", color: "#0a0a0f", fontFamily: "'DM Mono', monospace", fontSize: 13, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap" }}>
                Send →
              </button>
            </div>
            <div style={{ fontSize: 11, color: "#3a3a5a", marginTop: 10, textAlign: "center" }}>Educational use only. Not medical advice. Always consult a licensed healthcare provider.</div>
          </div>
        </div>
      )}

      {/* PROTOCOL BUILDER TAB */}
      {activeTab === "protocol" && (
        <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 6, letterSpacing: "-0.02em" }}>Protocol Builder</div>
            <div style={{ fontSize: 13, color: "#4a4a6a" }}>Describe your goal and AI will generate a tailored peptide protocol.</div>
          </div>
          <div style={{ background: "#0d0d16", border: "1px solid #1a1a2e", borderRadius: 12, padding: 24, marginBottom: 24 }}>
            <textarea value={protocolGoal} onChange={e => setProtocolGoal(e.target.value)} placeholder="e.g. 'Accelerate recovery from a torn rotator cuff while maintaining lean muscle mass' or 'Anti-aging protocol focused on longevity and cognitive function' or 'Fat loss with muscle preservation for a 45-year-old male'" style={{ width: "100%", background: "#12121e", border: "1px solid #1a1a2e", borderRadius: 8, padding: 14, color: "#e0e0e0", fontSize: 13, fontFamily: "'DM Mono', monospace", outline: "none", resize: "vertical", minHeight: 100, lineHeight: 1.6 }} />
            <button className="send-btn" onClick={generateProtocol} disabled={isGeneratingProtocol || !protocolGoal.trim()} style={{ marginTop: 14, background: isGeneratingProtocol ? "#1a1a2e" : "#4ECDC4", border: "none", borderRadius: 8, padding: "12px 28px", color: isGeneratingProtocol ? "#6a6a8a" : "#0a0a0f", fontFamily: "'DM Mono', monospace", fontSize: 13, fontWeight: 500, cursor: isGeneratingProtocol ? "not-allowed" : "pointer" }}>
              {isGeneratingProtocol ? "◎ Generating Protocol..." : "◎ Generate Protocol →"}
            </button>
          </div>

          {generatedProtocol && !generatedProtocol.error && (
            <div className="fade-in" style={{ background: "#0d0d16", border: "1px solid #4ECDC430", borderRadius: 12, padding: 28 }}>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700, color: "#4ECDC4", letterSpacing: "-0.01em" }}>{generatedProtocol.title}</div>
                <div style={{ fontSize: 13, color: "#6a6a8a", marginTop: 4 }}>{generatedProtocol.goal}</div>
                <div style={{ fontSize: 12, color: "#A78BFA", marginTop: 6 }}>Duration: {generatedProtocol.duration}</div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
                {generatedProtocol.peptides?.map((p, i) => {
                  const match = PEPTIDES.find(pd => pd.name.toLowerCase() === p.name.toLowerCase());
                  return (
                    <div key={i} style={{ background: "#12121e", border: "1px solid #1a1a2e", borderRadius: 10, padding: 18, display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "flex-start" }}>
                      <div style={{ width: 4, height: "100%", minHeight: 60, borderRadius: 2, background: match?.color || "#4ECDC4" }} />
                      <div>
                        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, color: "#fff", fontSize: 15 }}>{p.name}</div>
                        <div style={{ display: "flex", gap: 16, marginTop: 6, flexWrap: "wrap" }}>
                          <span style={{ fontSize: 12, color: "#4ECDC4" }}>Dose: {p.dose}</span>
                          <span style={{ fontSize: 12, color: "#A78BFA" }}>{p.frequency}</span>
                          <span style={{ fontSize: 12, color: "#F59E0B" }}>{p.timing}</span>
                          <span style={{ fontSize: 12, color: "#6a6a8a" }}>via {p.route}</span>
                        </div>
                        <div style={{ fontSize: 12, color: "#6a6a8a", marginTop: 8, lineHeight: 1.5 }}>{p.rationale}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {generatedProtocol.notes?.length > 0 && (
                <div style={{ background: "#12121e", border: "1px solid #2a2a1a", borderRadius: 8, padding: 16, marginBottom: 16 }}>
                  <div style={{ fontSize: 12, color: "#F59E0B", marginBottom: 8, fontWeight: 500 }}>Protocol Notes</div>
                  {generatedProtocol.notes.map((n, i) => <div key={i} style={{ fontSize: 12, color: "#8a8a6a", marginBottom: 4 }}>· {n}</div>)}
                </div>
              )}

              <div style={{ fontSize: 11, color: "#4a4a6a", background: "#12121e", border: "1px solid #1a1a2e", borderRadius: 8, padding: 12, lineHeight: 1.6 }}>
                ⚠ {generatedProtocol.disclaimer || "This protocol is for educational and research purposes only. Consult a licensed healthcare provider before using any peptide compounds."}
              </div>
            </div>
          )}
          {generatedProtocol?.error && (
            <div style={{ background: "#1a0a0a", border: "1px solid #EF4444", borderRadius: 8, padding: 16, color: "#EF4444", fontSize: 13 }}>{generatedProtocol.error}</div>
          )}
        </div>
      )}
    </div>
  );
}

function Section({ title, content, items, color, isText, isWarning }) {
  return (
    <div style={{ background: "#12121e", border: `1px solid ${isWarning ? "#EF444420" : "#1a1a2e"}`, borderRadius: 8, padding: 16 }}>
      <div style={{ fontSize: 11, color: isWarning ? "#EF4444" : "#4a4a6a", letterSpacing: "0.1em", marginBottom: 10, fontWeight: 500 }}>{title}</div>
      {isText ? (
        <div style={{ fontSize: 12, color: "#9a9ab0", lineHeight: 1.7 }}>{content}</div>
      ) : (
        items?.map((item, i) => (
          <div key={i} style={{ fontSize: 12, color: "#9a9ab0", marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: color || "#4ECDC4", fontSize: 8 }}>◆</span> {item}
          </div>
        ))
      )}
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div style={{ background: "#12121e", border: "1px solid #1a1a2e", borderRadius: 8, padding: 14 }}>
      <div style={{ fontSize: 10, color: "#4a4a6a", letterSpacing: "0.1em", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 13, color: "#e0e0e0" }}>{value}</div>
    </div>
  );
}

