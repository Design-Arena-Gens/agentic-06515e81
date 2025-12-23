"use client";

import { FormEvent, useMemo, useState } from "react";
import styles from "./page.module.css";
import {
  CampaignGoal,
  CampaignInputs,
  CampaignPlan,
  Platform,
  generateCampaignPlan,
  platformMeta,
} from "@/lib/agent";

type FormState = {
  brand: string;
  product: string;
  audience: string;
  tone: string;
  goal: CampaignGoal;
  keywords: string;
  pillars: string;
  cadence: number;
  campaignLength: number;
  promos: string;
  notes: string;
  platforms: Record<Platform, boolean>;
};

const initialForm: FormState = {
  brand: "Nebula Nutrition",
  product: "adaptogenic sparkling water",
  audience: "busy creatives who need calm focus without the crash",
  tone: "Playful",
  goal: "Product Launch",
  keywords: "focus fuel, calm energy, adaptogens, creators",
  pillars: "Problem agitation, Solution spotlight, Community proof, Rituals",
  cadence: 4,
  campaignLength: 3,
  promos: "Founding subscriber bundle + launch livestream with Q&A",
  notes: "Double down on clarity around functional ingredients and morning rituals.",
  platforms: {
    instagram: true,
    tiktok: true,
    linkedin: false,
    youtube: false,
    x: true,
  },
};

const tones = ["Playful", "Bold", "Warm", "Minimal", "Visionary"];
const goals: CampaignGoal[] = [
  "Product Launch",
  "Awareness",
  "Engagement",
  "Lead Generation",
  "Community",
];

export default function Home() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [plan, setPlan] = useState<CampaignPlan>(() =>
    generateCampaignPlan(toCampaignInputs(initialForm)),
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const activePlatforms = useMemo<Platform[]>(() => {
    const selected = Object.entries(form.platforms)
      .filter(([, enabled]) => enabled)
      .map(([key]) => key as Platform);
    return selected.length > 0 ? selected : ["instagram"];
  }, [form.platforms]);

  function handleInputChange(
    key: keyof FormState,
    value: string | number | boolean,
  ) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function togglePlatform(platform: Platform) {
    setForm((prev) => ({
      ...prev,
      platforms: {
        ...prev.platforms,
        [platform]: !prev.platforms[platform],
      },
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      setPlan(generateCampaignPlan(toCampaignInputs(form)));
      setIsGenerating(false);
    }, 120);
  }

  function quickShuffle() {
    setPlan(generateCampaignPlan(toCampaignInputs(form)));
  }

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <div>
          <p className={styles.kicker}>Agent workspace</p>
          <h1>Social Media Content Manager</h1>
          <p className={styles.subtitle}>
            Turn brand inputs into platform-ready ideas, calendars, and
            experiments in seconds.
          </p>
        </div>
        <button
          type="button"
          className={styles.secondaryButton}
          onClick={quickShuffle}
        >
          Regenerate all outputs
        </button>
      </header>

      <main className={styles.layout}>
        <section className={styles.formPanel}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.sectionTitle}>
              <span>1</span>
              Campaign inputs
            </div>

            <label className={styles.field}>
              <span>Brand</span>
              <input
                value={form.brand}
                onChange={(event) =>
                  handleInputChange("brand", event.target.value)
                }
                placeholder="Brand name"
              />
            </label>

            <label className={styles.field}>
              <span>Product or Offer</span>
              <input
                value={form.product}
                onChange={(event) =>
                  handleInputChange("product", event.target.value)
                }
                placeholder="What are we promoting?"
              />
            </label>

            <label className={styles.field}>
              <span>Primary audience</span>
              <textarea
                value={form.audience}
                rows={2}
                onChange={(event) =>
                  handleInputChange("audience", event.target.value)
                }
              />
            </label>

            <div className={styles.inlineFields}>
              <label className={styles.field}>
                <span>Voice & tone</span>
                <select
                  value={form.tone}
                  onChange={(event) =>
                    handleInputChange("tone", event.target.value)
                  }
                >
                  {tones.map((tone) => (
                    <option key={tone} value={tone}>
                      {tone}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                <span>Campaign goal</span>
                <select
                  value={form.goal}
                  onChange={(event) =>
                    handleInputChange("goal", event.target.value)
                  }
                >
                  {goals.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className={styles.field}>
              <span>Keywords & messaging cues</span>
              <textarea
                value={form.keywords}
                rows={2}
                placeholder="Comma separated keywords"
                onChange={(event) =>
                  handleInputChange("keywords", event.target.value)
                }
              />
            </label>

            <label className={styles.field}>
              <span>Content pillars</span>
              <textarea
                value={form.pillars}
                rows={2}
                placeholder="Comma separated pillars"
                onChange={(event) =>
                  handleInputChange("pillars", event.target.value)
                }
              />
            </label>

            <label className={styles.field}>
              <span>Promos & incentives</span>
              <textarea
                value={form.promos}
                rows={2}
                onChange={(event) =>
                  handleInputChange("promos", event.target.value)
                }
              />
            </label>

            <label className={styles.field}>
              <span>Guardrails & notes</span>
              <textarea
                value={form.notes}
                rows={2}
                onChange={(event) =>
                  handleInputChange("notes", event.target.value)
                }
              />
            </label>

            <div className={styles.inlineFields}>
              <label className={styles.field}>
                <span>Posts per week</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={form.cadence}
                  onChange={(event) =>
                    handleInputChange("cadence", Number(event.target.value))
                  }
                />
              </label>
              <label className={styles.field}>
                <span>Campaign length (weeks)</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={form.campaignLength}
                  onChange={(event) =>
                    handleInputChange(
                      "campaignLength",
                      Number(event.target.value),
                    )
                  }
                />
              </label>
            </div>

            <div className={styles.sectionTitle}>
              <span>2</span>
              Platforms
            </div>

            <div className={styles.platformGrid}>
              {Object.entries(platformMeta).map(([key, profile]) => (
                <button
                  type="button"
                  key={key}
                  className={`${styles.platformChip} ${
                    form.platforms[key as Platform] ? styles.selected : ""
                  }`}
                  onClick={() => togglePlatform(key as Platform)}
                >
                  <strong>{profile.label}</strong>
                  <span>{profile.description}</span>
                </button>
              ))}
            </div>

            <button
              type="submit"
              className={styles.primaryButton}
              disabled={isGenerating}
            >
              {isGenerating ? "Generating…" : "Generate campaign"}
            </button>
          </form>
        </section>

        <section className={styles.resultsPanel}>
          <div className={styles.summaryCard}>
            <header>
              <p className={styles.summaryKicker}>Campaign blueprint</p>
              <h2>{plan.headline}</h2>
            </header>
            <p className={styles.positioning}>{plan.positioning}</p>
            <p className={styles.narrative}>{plan.narrative}</p>
            <ul className={styles.supportingPoints}>
              {plan.supportingPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className={styles.hashtagBlock}>
              {plan.heroHashtags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className={styles.windowsCard}>
            <h3>Posting windows</h3>
            <div className={styles.windowsGrid}>
              {activePlatforms.map((platform) => (
                <div key={platform}>
                  <p className={styles.platformLabel}>
                    {platformMeta[platform].label}
                  </p>
                  <ul>
                    {plan.postingWindows[platform].map((slot) => (
                      <li key={slot}>{slot}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {activePlatforms.map((platform) => {
            const profile = platformMeta[platform];
            const ideas = plan.ideas[platform] ?? [];
            return (
              <div key={platform} className={styles.platformSection}>
                <header>
                  <div>
                    <p className={styles.platformSubtitle}>{profile.label}</p>
                    <h3>{profile.mindset}</h3>
                  </div>
                  <button
                    type="button"
                    className={styles.smallButton}
                    onClick={quickShuffle}
                  >
                    Refresh ideas
                  </button>
                </header>
                <ul className={styles.quickWins}>
                  {profile.quickWins.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
                <div className={styles.ideaGrid}>
                  {ideas.map((idea, index) => (
                    <article key={`${idea.title}-${index}`}>
                      <header>
                        <span className={styles.ideaPill}>{idea.format}</span>
                        <span className={styles.ideaPillAlt}>
                          {idea.bestTime}
                        </span>
                      </header>
                      <h4>{idea.title}</h4>
                      <p className={styles.ideaHook}>{idea.hook}</p>
                      <p className={styles.ideaBody}>{idea.body}</p>
                      <p className={styles.ideaMeta}>
                        CTA: <strong>{idea.cta}</strong> • Track:{" "}
                        <strong>{idea.track}</strong>
                      </p>
                      <p className={styles.ideaMeta}>
                        Asset: <span>{idea.asset}</span>
                      </p>
                      <div className={styles.hashtagBlock}>
                        {idea.hashtags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}

          <div className={styles.calendarSection}>
            <header>
              <h3>Execution calendar</h3>
              <p>
                Anchor posts to weekly rituals and add status updates as assets
                ship.
              </p>
            </header>
            <div className={styles.calendarGrid}>
              {plan.calendar.map((entry, index) => (
                <div key={`${entry.dateLabel}-${index}`}>
                  <p className={styles.calendarDate}>{entry.dateLabel}</p>
                  <p className={styles.calendarPlatform}>
                    {platformMeta[entry.platform].label}
                  </p>
                  <p className={styles.calendarAngle}>{entry.angle}</p>
                  <p className={styles.calendarFormat}>{entry.format}</p>
                  <p className={styles.calendarNote}>{entry.note}</p>
                  <span className={styles.calendarStatus}>{entry.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.doublePanel}>
            <div>
              <h3>Experiments to run</h3>
              <ul>
                {plan.experiments.map((experiment) => (
                  <li key={experiment}>{experiment}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Repurposing map</h3>
              <ul>
                {plan.repurposing.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.metricsPanel}>
            <h3>Measurement checklist</h3>
            <ul>
              {plan.metricsChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

function toCampaignInputs(form: FormState): CampaignInputs {
  const platforms = Object.entries(form.platforms)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key as Platform);

  const keywords = splitAndTrim(form.keywords);
  const pillars = splitAndTrim(form.pillars);

  return {
    brand: form.brand.trim() || "Untitled brand",
    product: form.product.trim() || "signature offer",
    audience:
      form.audience.trim() || "your target audience that craves this solution",
    tone: form.tone,
    goal: form.goal,
    keywords,
    pillars,
    cadence: Math.min(Math.max(form.cadence || 3, 1), 14),
    campaignLength: Math.min(Math.max(form.campaignLength || 4, 1), 12),
    platforms: platforms.length > 0 ? platforms : ["instagram"],
    promos: form.promos,
    notes: form.notes,
  };
}

function splitAndTrim(value: string) {
  return value
    .split(/[,|\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}
