import { CheckCircle, Loader2, Circle } from 'lucide-react';

const AGENTS = ['planner', 'coder', 'reviewer', 'explainer'];
const LABELS = { planner: 'Planner', coder: 'Coder', reviewer: 'Reviewer', explainer: 'Explainer' };

export default function AgentPipeline({ current, done }) {
  return (
    <div className="flex items-center justify-between bg-panel rounded-xl p-4 mb-4 border border-gray-800">
      {AGENTS.map((agent, i) => {
        const isDone = done.includes(agent);
        const isActive = current === agent;
        return (
          <div key={agent} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1">
              <div className={`rounded-full p-2 ${isDone ? 'bg-green-500/20' : isActive ? 'bg-indigo-500/20' : 'bg-gray-800'}`}>
                {isDone && <CheckCircle size={20} className="text-green-400" />}
                {isActive && <Loader2 size={20} className="text-indigo-400 animate-spin" />}
                {!isDone && !isActive && <Circle size={20} className="text-gray-600" />}
              </div>
              <span className="text-xs text-gray-400">{LABELS[agent]}</span>
            </div>
            {i < AGENTS.length - 1 && <div className="flex-1 h-px bg-gray-800 mx-2" />}
          </div>
        );
      })}
    </div>
  );
}