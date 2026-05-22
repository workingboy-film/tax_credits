import { ArrowRight, Database, ShieldCheck } from "lucide-react";
import { creditPrograms } from "./data/creditPrograms";
import { isSupabaseConfigured } from "./lib/supabase";
import "./styles.css";

export default function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">Working Boy</p>
        <h1>State Tax Credits</h1>
        <p className="lede">
          A temporary planning page for comparing state film incentives before a producer starts treating the credit as real money in the finance plan.
        </p>
        <div className="hero-actions">
          <a href="#programs" className="primary-link">
            Review programs <ArrowRight size={16} />
          </a>
          <span className="supabase-pill">
            <Database size={15} />
            Supabase: {isSupabaseConfigured ? "connected" : "env pending"}
          </span>
        </div>
      </section>

      <section className="panel grid-two">
        <div>
          <p className="section-kicker">What this tracks</p>
          <h2>Credits are part of the capital stack, not a shortcut around it.</h2>
        </div>
        <p>
          The useful question is not just “what is the headline rate?” It is what qualifies, when the money arrives, what a lender will advance, and how that advance changes recoupment.
        </p>
      </section>

      <section id="programs" className="program-list">
        {creditPrograms.map((program) => (
          <article className="program-card" key={program.state}>
            <div className="program-card-header">
              <div>
                <p className="state-label">{program.state}</p>
                <h2>{program.type}</h2>
              </div>
              <span>{program.baseRate}</span>
            </div>
            <p>{program.planningNote}</p>
          </article>
        ))}
      </section>

      <section className="panel caution">
        <ShieldCheck size={22} />
        <div>
          <h2>Planning boundary</h2>
          <p>
            This page is not legal, tax, or financing advice. Before Working Boy relies on any incentive, confirm the state rules, qualified spend, audit requirements, lender advance rate, and waterfall treatment with the right professionals.
          </p>
        </div>
      </section>
    </main>
  );
}
