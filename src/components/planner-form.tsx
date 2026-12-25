import { ArrowRight, ChevronDown } from 'lucide-react';
import { budgets, type Preferences } from '@/lib/planner';

const initial: Preferences = { activity: 'any', meeting: 'any', suit: 'any', privacy: 'any', format: 'any', photos: 'any', budget: 'any' };

const fields = [
  { name: 'activity', label: 'Activity', options: [['any', 'Any'], ['snorkel', 'Snorkeling'], ['dive', 'Diving']] },
  { name: 'meeting', label: 'Getting there', options: [['any', 'Any'], ['self-drive', 'Self-drive'], ['reykjavik', 'Reykjavík pickup']] },
  { name: 'privacy', label: 'Tour type', options: [['any', 'Any'], ['shared', 'Shared'], ['private', 'Private']] },
  { name: 'budget', label: 'Budget', options: [['any', 'Any'], ...Object.entries(budgets)] },
] as const;

export function PlannerForm({ value = initial, home = false }: { value?: Preferences; home?: boolean }) {
  return (
    <section className={`planner-panel${home ? ' planner-panel-home' : ''}`} id="planner" aria-labelledby="planner-title">
      <div className="planner-heading">
        <h2 id="planner-title">{home ? 'Find a Silfra tour' : 'Choose your preferences'}</h2>
      </div>
      <form method="get" action="/plan#results" className="planner-form">
        <div className="planner-fields">
          {fields.map(({ name, label, options }) => (
            <label key={name}>
              <span id={`planner-label-${name}`}>{label}</span>
              <span className="select-shell">
                <select name={name} aria-labelledby={`planner-label-${name}`} defaultValue={value[name]}>
                  {options.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
                </select>
                <ChevronDown size={16} className="select-chevron" aria-hidden="true" />
              </span>
            </label>
          ))}
        </div>
        <div className="planner-actions">
          <button type="submit" className="button planner-submit">{home ? 'Find tours' : 'Show tours'} <ArrowRight size={17} aria-hidden="true" /></button>
        </div>
      </form>
    </section>
  );
}
