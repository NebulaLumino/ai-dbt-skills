"use client";
import { useState } from "react";

const MODULES = [
  { id: "mindfulness", name: "Mindfulness", emoji: "🧘", color: "from-violet-600 to-purple-700", description: "Live in the present moment with awareness and acceptance" },
  { id: "distress-tolerance", name: "Distress Tolerance", emoji: "🛡️", color: "from-blue-600 to-cyan-700", description: "Survive crises without making things worse" },
  { id: "emotion-regulation", name: "Emotion Regulation", emoji: "⚡", color: "from-amber-500 to-orange-600", description: "Reduce emotional vulnerability and increase emotional resilience" },
  { id: "interpersonal-effectiveness", name: "Interpersonal Effectiveness", emoji: "🤝", color: "from-emerald-600 to-teal-700", description: "Build healthy relationships and communicate assertively" },
];

const SKILLS: Record<string, { name: string; description: string }[]> = {
  "mindfulness": [
    { name: "What Skills", description: "Observing, describing, and participating in the present moment" },
    { name: "How Skills", description: "Non-judgmental stance, one-mindfully, and effectiveness" },
    { name: "Wise Mind", description: "Integrating reasonable and emotional minds for balanced decisions" },
  ],
  "distress-tolerance": [
    { name: "ACCEPTS", description: "Activities, Contributing, Comparisons, Emotions, Pushing away, Thoughts, Sensations" },
    { name: "TIPP", description: "Temperature, Intense exercise, Paced breathing, Progressive relaxation" },
    { name: "STOP", description: "Stop, Take a step back, Observe, Proceed mindfully" },
    { name: "Self-Soothe", description: "Use your five senses to comfort yourself in crisis" },
  ],
  "emotion-regulation": [
    { name: "Identify & Label Emotions", description: "Recognize and name your feelings accurately" },
    { name: "Check Emotion Facts", description: "Validate whether emotions fit the facts of a situation" },
    { name: "Opposite Action", description: "Act opposite to the emotion urge when it's unjustified" },
    { name: "Reduce Vulnerability", description: "Build up your emotional resilience through ABC PLEASE" },
  ],
  "interpersonal-effectiveness": [
    { name: "DEAR MAN", description: "Describe, Express, Assert, Reinforce, Mindful, Appear confident, Negotiate" },
    { name: "FAST", description: "Fair, no Apologies, Stick to values, Truthful" },
    { name: "GIVE", description: "Gentle, Interested, Validate, Easy manner" },
  ],
};

export default function DBTPage() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [mode, setMode] = useState<"lesson" | "scenario" | "coaching" | null>(null);
  const [userInput, setUserInput] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [lessonContent, setLessonContent] = useState<{ type: string; content: string }[]>([]);

  const module = MODULES.find(m => m.id === selectedModule);
  const skills = selectedModule ? SKILLS[selectedModule] || [] : [];

  const callGenerate = async (action: string, extra: Record<string, string> = {}) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ module: module?.name, topic: selectedSkill, action, userInput, ...extra }),
      });
      const data = await res.json();
      setResult(data.result || data.error);
    } catch {
      setResult("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const addToLesson = (type: string, content: string) => {
    setLessonContent(prev => [...prev, { type, content }]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-5xl mb-4">🧠</div>
          <h1 className="text-3xl font-bold text-white mb-2">DBT Skills Trainer</h1>
          <p className="text-gray-400">Dialectical Behavior Therapy — Learn, Practice, Grow</p>
        </div>

        {/* Module Selection */}
        {!selectedModule && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-violet-300 mb-6 text-center">Choose a DBT Module</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MODULES.map(mod => (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModule(mod.id)}
                  className={`bg-gradient-to-r ${mod.color} p-6 rounded-2xl text-left hover:opacity-90 transition-opacity border border-white/10`}
                >
                  <div className="text-3xl mb-3">{mod.emoji}</div>
                  <div className="text-lg font-bold text-white mb-1">{mod.name}</div>
                  <div className="text-sm text-white/80">{mod.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Skill Selection */}
        {selectedModule && !selectedSkill && (
          <div className="mb-8">
            <button onClick={() => setSelectedModule(null)} className="text-gray-400 hover:text-white mb-4 text-sm">← Back to modules</button>
            <div className={`bg-gradient-to-r ${module?.color} p-1 rounded-2xl mb-6`}>
              <div className="bg-gray-900 rounded-xl p-6">
                <div className="text-3xl mb-2">{module?.emoji}</div>
                <h2 className="text-2xl font-bold text-white">{module?.name}</h2>
                <p className="text-gray-400 text-sm mt-1">{module?.description}</p>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-4">Skills in this Module</h3>
            <div className="grid grid-cols-1 gap-3">
              {skills.map(skill => (
                <button
                  key={skill.name}
                  onClick={() => setSelectedSkill(skill.name)}
                  className="bg-gray-800/80 border border-gray-700 p-4 rounded-xl text-left hover:bg-gray-700/80 transition-colors"
                >
                  <div className="font-semibold text-white">{skill.name}</div>
                  <div className="text-sm text-gray-400 mt-1">{skill.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Skill Workspace */}
        {selectedModule && selectedSkill && (
          <div className="mb-8">
            <button onClick={() => setSelectedSkill(null)} className="text-gray-400 hover:text-white mb-4 text-sm">← Back to skills</button>
            <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 mb-6">
              <h2 className="text-2xl font-bold text-white mb-1">{selectedSkill}</h2>
              <p className="text-gray-400 text-sm mb-6">
                {skills.find(s => s.name === selectedSkill)?.description}
              </p>

              {/* Mode Tabs */}
              <div className="flex gap-3 mb-6">
                {[
                  { key: "lesson", label: "📖 Learn", emoji: "📖" },
                  { key: "scenario", label: "🎭 Practice", emoji: "🎭" },
                  { key: "coaching", label: "💬 Coach", emoji: "💬" },
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => { setMode(tab.key as "lesson" | "scenario" | "coaching"); setResult(null); }}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      mode === tab.key
                        ? "bg-violet-600 text-white"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Lesson Mode */}
              {mode === "lesson" && (
                <div>
                  <p className="text-gray-300 text-sm mb-4">Learn the skill concept, get examples, and complete a worksheet.</p>
                  <button
                    onClick={async () => {
                      await callGenerate("skillLesson");
                      addToLesson("lesson", "Skill lesson generated");
                    }}
                    disabled={loading}
                    className="bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 text-white px-6 py-3 rounded-xl font-medium transition-colors"
                  >
                    {loading ? "Generating..." : "Generate Lesson"}
                  </button>
                </div>
              )}

              {/* Scenario Mode */}
              {mode === "scenario" && (
                <div>
                  <p className="text-gray-300 text-sm mb-4">Practice applying this skill in a realistic scenario.</p>
                  <button
                    onClick={() => callGenerate("scenarioPractice")}
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white px-6 py-3 rounded-xl font-medium transition-colors"
                  >
                    {loading ? "Generating..." : "Start Practice Scenario"}
                  </button>
                </div>
              )}

              {/* Coaching Mode */}
              {mode === "coaching" && (
                <div>
                  <p className="text-gray-300 text-sm mb-4">Get personalized coaching on applying this skill to your situation.</p>
                  <textarea
                    value={userInput}
                    onChange={e => setUserInput(e.target.value)}
                    placeholder="Describe your current situation or struggle..."
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 mb-3 resize-none"
                    rows={3}
                  />
                  <button
                    onClick={() => callGenerate("coaching")}
                    disabled={loading}
                    className="bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 text-white px-6 py-3 rounded-xl font-medium transition-colors"
                  >
                    {loading ? "Generating..." : "Get Coaching"}
                  </button>
                </div>
              )}

              {/* Result */}
              {result && (
                <div className="mt-6 bg-gray-900 border border-violet-500/30 rounded-xl p-5">
                  <div className="text-sm text-violet-400 font-semibold mb-2">AI Response</div>
                  <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">{result}</div>
                </div>
              )}
            </div>

            {/* Saved Lessons */}
            {lessonContent.length > 0 && (
              <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-4">
                <h4 className="text-white font-semibold mb-2">📚 Session Notes</h4>
                {lessonContent.map((item, i) => (
                  <div key={i} className="text-gray-300 text-sm border-b border-gray-700 pb-2 mb-2">{item.content}</div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
