export type Platform = "instagram" | "tiktok" | "linkedin" | "youtube" | "x";

export interface CampaignInputs {
  brand: string;
  product: string;
  audience: string;
  tone: string;
  goal: CampaignGoal;
  keywords: string[];
  pillars: string[];
  cadence: number;
  campaignLength: number;
  platforms: Platform[];
  promos?: string;
  notes?: string;
}

export type CampaignGoal =
  | "Product Launch"
  | "Awareness"
  | "Engagement"
  | "Lead Generation"
  | "Community";

export interface ContentIdea {
  platform: Platform;
  title: string;
  hook: string;
  body: string;
  format: string;
  cta: string;
  hashtags: string[];
  asset: string;
  bestTime: string;
  pillar: string;
  track: string;
}

export interface CalendarEntry {
  dateLabel: string;
  platform: Platform;
  format: string;
  angle: string;
  asset: string;
  note: string;
  status: "Planned" | "Ready" | "Needs assets";
}

export interface CampaignPlan {
  headline: string;
  positioning: string;
  narrative: string;
  supportingPoints: string[];
  heroHashtags: string[];
  postingWindows: Record<Platform, string[]>;
  ideas: Record<Platform, ContentIdea[]>;
  calendar: CalendarEntry[];
  experiments: string[];
  repurposing: string[];
  metricsChecklist: string[];
  inputSnapshot: CampaignInputs;
}

interface PlatformProfile {
  label: string;
  description: string;
  primeTimes: string[];
  formats: string[];
  mindset: string;
  quickWins: string[];
  metrics: string[];
}

export const platformMeta: Record<Platform, PlatformProfile> = {
  instagram: {
    label: "Instagram",
    description:
      "Visually-led storytelling with a mix of reels, carousels, and intentional captions.",
    primeTimes: ["Mon 9AM", "Wed 1PM", "Thu 7PM"],
    formats: [
      "Reel spotlight",
      "Carousel breakdown",
      "Story poll",
      "Behind-the-scenes clip",
    ],
    mindset:
      "High-energy highlight reel that humanizes the brand while showcasing the product in action.",
    quickWins: [
      "Use the first 3 seconds to land the transformation promise.",
      "Caption structure: hook → value → CTA → one focused hashtag block.",
      "Turn carousels into story frames for easy repurposing.",
    ],
    metrics: ["Saves", "Shares", "Completion rate"],
  },
  tiktok: {
    label: "TikTok",
    description:
      "Native-first, fast-paced storytelling with pattern interrupts and creator-style dialogue.",
    primeTimes: ["Tue 10AM", "Thu 8PM", "Sat 11AM"],
    formats: ["Trend remix", "Duet breakdown", "POV skit", "Raw demo"],
    mindset:
      "Quick dopamine hits, creator voice, and tight edit pacing to stay in algorithmic favor.",
    quickWins: [
      "Open with the biggest tension point in <2 seconds.",
      "Layer captions on-screen to reinforce the CTA.",
      "Anchor each video to a question the audience is already asking.",
    ],
    metrics: ["Watch-through rate", "Shares", "Profile taps"],
  },
  linkedin: {
    label: "LinkedIn",
    description:
      "Narrative-driven thought leadership with actionable frameworks tied to business outcomes.",
    primeTimes: ["Tue 8AM", "Wed 9AM", "Thu 12PM"],
    formats: [
      "Playbook thread",
      "Founder POV",
      "Data carousel",
      "Conversation starter",
    ],
    mindset:
      "Lead with insight, back it with proof, and close with a call to contribute or DM.",
    quickWins: [
      "Hook with contrarian takeaways or fresh data points.",
      "Use skimmable structure: headline → context → 3-part framework → CTA.",
      "Tag collaborators to extend reach.",
    ],
    metrics: ["Comments", "DMs", "Click-through rate"],
  },
  youtube: {
    label: "YouTube Shorts",
    description:
      "Snackable vertical stories that ladder up to longer-form narratives or playlists.",
    primeTimes: ["Mon 6PM", "Wed 5PM", "Sun 10AM"],
    formats: ["Micro-doc", "How-to snippet", "Reaction hook", "Storyboard teaser"],
    mindset:
      "Educate while entertaining, and funnel viewers into deeper content ecosystems.",
    quickWins: [
      "Design bold thumbnail text even for Shorts to help on desktop.",
      "Insert pattern interrupt at 40% mark to retain viewers.",
      "Tie each Short to a playlist or lead magnet.",
    ],
    metrics: ["Average view duration", "Subscribers", "Description clicks"],
  },
  x: {
    label: "X / Twitter",
    description:
      "High-frequency, conversation-first updates that translate product value into punchy statements.",
    primeTimes: ["Mon 8AM", "Wed 12PM", "Fri 9AM"],
    formats: ["Thread", "Quote commentary", "Live react", "Build-in-public"],
    mindset:
      "Lead with conviction, use social proof, and keep shipping small observations.",
    quickWins: [
      "Pin a top-performing thread that aligns with the campaign CTA.",
      "Use alternating rhythm of insight → hook → CTA across a thread.",
      "Follow up with poll or question to encourage replies.",
    ],
    metrics: ["Profile visits", "Reply depth", "Click-through rate"],
  },
};

const goalDrivers: Record<CampaignGoal, string[]> = {
  "Product Launch": [
    "Highlight the tangible before/after that the launch unlocks.",
    "Build anticipation with behind-the-scenes, countdowns, and early access.",
    "Drive urgency with social proof, scarcity, or founder POV moments.",
  ],
  Awareness: [
    "Lead with the audience tension to make the problem instantly recognizable.",
    "Create thumb-stopping visuals that cue the brand promise in under 2 seconds.",
    "Mirror the vocabulary your audience already uses when venting about this topic.",
  ],
  Engagement: [
    "Invite co-creation via polls, questions, and remixable templates.",
    "Offer bite-sized value that rewards commenting, saving, or stitching.",
    "Respond visibly to community contributions to keep the loop alive.",
  ],
  "Lead Generation": [
    "Frame the offer around an irresistible quick win.",
    "Use storytelling to build trust before dropping the lead magnet.",
    "Make the CTA ultra-specific and reduce any friction in the next step.",
  ],
  Community: [
    "Spotlight member stories and shared rituals.",
    "Design challenges or prompts that encourage recurring participation.",
    "Celebrate milestones with surprise-and-delight touchpoints.",
  ],
};

const toneDescriptors: Record<string, string> = {
  Playful: "Bright, wink-worthy copy with conversational asides and emojis.",
  Bold: "Confident, challenger brand voice with punchy one-liners and data-backed proof.",
  Warm: "Empathetic storytelling with sensory language and inclusive we/you phrasing.",
  Minimal: "Brevity-first messaging with crystal clear structure and clean visuals.",
  Visionary: "Future-casting tone with strategic POVs and mission-centered storytelling.",
};

const ctaByGoal: Record<CampaignGoal, string[]> = {
  "Product Launch": [
    "Join the waitlist",
    "Claim the launch bonus",
    "Be first to try it",
    "Unlock early access",
  ],
  Awareness: [
    "See how it works",
    "Meet the brand",
    "Discover the shift",
    "Share with a teammate",
  ],
  Engagement: [
    "Vote in the poll",
    "Drop your take",
    "Remix this template",
    "Tag a collaborator",
  ],
  "Lead Generation": [
    "Download the playbook",
    "Get the checklist",
    "Access the private session",
    "Grab the swipe file",
  ],
  Community: [
    "Join the ritual",
    "Celebrate with us",
    "Nominate a member",
    "Share your win",
  ],
};

const hashtagFillers = [
  "Team",
  "Launch",
  "Daily",
  "Vibes",
  "Insider",
  "Playbook",
  "Momentum",
  "Creator",
  "GoalGetter",
  "BehindTheScenes",
];

export function generateCampaignPlan(input: CampaignInputs): CampaignPlan {
  const sanitizedKeywords = input.keywords.map(cleanHash).filter(Boolean);
  const sanitizedPillars = input.pillars.filter(Boolean);

  const narrative = buildNarrative(input);
  const heroHashtags = buildHeroHashtags(
    sanitizedKeywords,
    input.brand,
    input.goal,
  );

  const ideas = input.platforms.reduce<Record<Platform, ContentIdea[]>>(
    (acc, platform) => {
      acc[platform] = buildIdeasForPlatform(platform, input, sanitizedPillars);
      return acc;
    },
    {} as Record<Platform, ContentIdea[]>,
  );

  const calendar = buildCalendar(input, ideas);
  const experiments = buildExperiments(input);
  const repurposing = buildRepurposingSuggestions(input);
  const metricsChecklist = buildMetricsChecklist(input);

  return {
    headline: `${input.brand} • ${input.goal} sprint`,
    positioning: narrative.positioning,
    narrative: narrative.story,
    supportingPoints: narrative.supporting,
    heroHashtags,
    postingWindows: getPostingWindows(input.platforms),
    ideas,
    calendar,
    experiments,
    repurposing,
    metricsChecklist,
    inputSnapshot: input,
  };
}

function buildNarrative(input: CampaignInputs) {
  const tone = toneDescriptors[input.tone] ?? input.tone;
  const goalHooks = goalDrivers[input.goal];
  const pillarLine =
    input.pillars.length > 0
      ? `Content anchors: ${input.pillars.slice(0, 3).join(", ")}.`
      : "";

  const positioning = `${input.brand} is the go-to ${input.product.toLowerCase()} for ${input.audience.trim()}.`;

  const story = `${capitalizeFirst(input.brand)} is launching a ${input.product.toLowerCase()} moment that speaks directly to ${input.audience.trim()}. We'll lead with ${input.goal.toLowerCase()} energy, using a ${input.tone.toLowerCase()} tone. ${pillarLine}`;

  const supporting = [
    `Tone guardrail: ${tone}`,
    goalHooks[0],
    goalHooks[1],
    goalHooks[2],
  ].filter(Boolean);

  return { positioning, story, supporting };
}

function buildHeroHashtags(
  keywords: string[],
  brand: string,
  goal: CampaignGoal,
) {
  const base = keywords.slice(0, 3);
  if (base.length < 3) {
    base.push(cleanHash(brand));
  }
  const extras = [cleanHash(goal), cleanHash(`${brand} ${goal}`)];
  while (base.length < 5) {
    base.push(
      hashtagFillers[(base.length + goal.length) % hashtagFillers.length],
    );
  }
  return [...new Set([...base, ...extras])].filter(Boolean).map(cleanHash);
}

function buildIdeasForPlatform(
  platform: Platform,
  input: CampaignInputs,
  pillars: string[],
): ContentIdea[] {
  const meta = platformMeta[platform];
  const cadenceTarget = Math.max(input.cadence, 3);
  const pillarList =
    pillars.length > 0
      ? pillars
      : [
          "Problem / tension",
          "Solution spotlight",
          "Community proof",
          "Behind the scenes",
        ];

  const angles = buildAngles(input.goal, pillarList);

  const ideas: ContentIdea[] = [];
  for (let i = 0; i < cadenceTarget; i++) {
    const angle = angles[i % angles.length];
    const hook = buildHook(platform, angle, input);
    const body = buildBody(platform, angle, input);
    const format = meta.formats[i % meta.formats.length];
    const cta = pickFrom(ctaByGoal[input.goal]);
    const hashtags = generateHashtags(angle, input);
    const asset = suggestAsset(format, angle);
    const primeTimes = meta.primeTimes;
    const bestTime = primeTimes[i % primeTimes.length];
    const track = pickFrom(meta.metrics);

    ideas.push({
      platform,
      title: angle.title,
      hook,
      body,
      format,
      cta,
      hashtags,
      asset,
      bestTime,
      pillar: angle.pillar,
      track,
    });
  }

  return ideas;
}

function buildAngles(goal: CampaignGoal, pillars: string[]) {
  const baseAngles = [
    {
      title: "Before vs. after snapshot",
      pillar: pillars[0] ?? "Transformation",
      focus:
        "Contrast what life looks like today versus post-adoption of the offer.",
    },
    {
      title: "Micro-story testimonial",
      pillar: pillars[1] ?? "Proof",
      focus:
        "Feature a real quote, stat, or founder POV as narrative proof the offer works.",
    },
    {
      title: "Behind-the-scenes build",
      pillar: pillars[2] ?? "Process",
      focus:
        "Reveal how the product comes together or the strategy powering the launch.",
    },
    {
      title: "Interactive prompt",
      pillar: pillars[3] ?? "Engagement",
      focus:
        "Give the community a reason to respond, duet, or save for later.",
    },
    {
      title: "Playbook swipe",
      pillar: pillars[4] ?? "Education",
      focus: "Share a framework, checklist, or myth-busting insight.",
    },
  ];

  if (goal === "Lead Generation") {
    baseAngles.unshift({
      title: "Lead magnet breakdown",
      pillar: "Acquisition",
      focus:
        "Tease the value of the gated resource and walk through the instant win.",
    });
  }

  if (goal === "Community") {
    baseAngles.push({
      title: "Member spotlight",
      pillar: "Community",
      focus: "Elevate a community member story and invite others to share.",
    });
  }

  return baseAngles;
}

function buildHook(platform: Platform, angle: ReturnType<typeof buildAngles>[0], input: CampaignInputs) {
  const persona = input.audience;
  const product = input.product;
  const tone = input.tone.toLowerCase();
  const prefixMap: Record<Platform, string[]> = {
    instagram: [
      `POV: ${persona} discovers ${input.brand}`,
      `Still ${angle.focus.split(" ")[0]}? Try this.`,
      `The ${tone} way to ${product.toLowerCase()}.`,
    ],
    tiktok: [
      `Stop scrolling if you're a ${persona}.`,
      `The ${tone} secret ${persona} wish they knew sooner.`,
      `${input.brand} in 3 beats.`,
    ],
    linkedin: [
      `${persona} are over ${angle.focus.toLowerCase()}.`,
      `A ${tone} playbook for ${product.toLowerCase()}.`,
      `${input.brand} trend watch.`,
    ],
    youtube: [
      `${product} in 45 seconds.`,
      `From problem → ${input.brand} solution.`,
      `The ${tone} ritual ${persona} rely on.`,
    ],
    x: [
      `${persona} keep asking for this.`,
      `${input.brand} thread: ${angle.title}`,
      `Hot take: ${product} is broken without this.`,
    ],
  };

  const hooks = prefixMap[platform];
  return pickFrom(hooks);
}

function buildBody(platform: Platform, angle: { focus: string; title: string }, input: CampaignInputs) {
  const template = {
    instagram: `Hook → Tension → ${input.product} moment → CTA. Highlight: ${angle.focus}`,
    tiktok: `Scene 1: tension. Scene 2: ${input.brand} solves it. Scene 3: transformation proof.`,
    linkedin: `1) Context\n2) Insight\n3) Framework tied to ${input.product}\n4) CTA`,
    youtube: `Intro → Problem setup → 3-step walkthrough → CTA → End card with ${input.brand}`,
    x: `Tweet 1 (hook). Tweet 2-4 (insights). Tweet 5 (CTA). Bonus: bonus tip referencing ${input.product}.`,
  };

  return template[platform];
}

function generateHashtags(angle: { pillar: string }, input: CampaignInputs) {
  const base = input.keywords.map(cleanHash).slice(0, 3);
  base.push(cleanHash(input.brand));
  base.push(cleanHash(angle.pillar));
  return [...new Set(base)].filter(Boolean);
}

function suggestAsset(format: string, angle: { pillar: string }) {
  if (format.toLowerCase().includes("carousel")) {
    return "Design carousel slides with bold hook cover.";
  }
  if (format.toLowerCase().includes("reel") || format.toLowerCase().includes("short")) {
    return "Shoot vertical video with captions and punchy cuts.";
  }
  if (format.toLowerCase().includes("thread")) {
    return "Draft 6-8 card thread with header graphic.";
  }
  if (angle.pillar.toLowerCase().includes("community")) {
    return "Collect UGC quotes, screenshots, or member stories.";
  }
  return "Create clean graphic template aligned with campaign colors.";
}

function getPostingWindows(platforms: Platform[]) {
  const windows: Record<Platform, string[]> = {} as Record<Platform, string[]>;
  platforms.forEach((platform) => {
    windows[platform] = platformMeta[platform].primeTimes;
  });
  return windows;
}

function buildCalendar(
  input: CampaignInputs,
  ideas: Record<Platform, ContentIdea[]>,
): CalendarEntry[] {
  const totalPosts = input.cadence * input.campaignLength;
  const platforms = input.platforms;
  const calendar: CalendarEntry[] = [];
  const baseDate = nextMonday();

  for (let i = 0; i < totalPosts; i++) {
    const platform = platforms[i % platforms.length];
    const ideaSet = ideas[platform];
    const idea = ideaSet[i % ideaSet.length];

    const date = new Date(baseDate);
    const week = Math.floor(i / input.cadence);
    const slot = i % input.cadence;
    date.setDate(baseDate.getDate() + week * 7 + slotSpacing(slot, input.cadence));

    const dateLabel = date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

    calendar.push({
      dateLabel,
      platform,
      format: idea.format,
      angle: idea.title,
      asset: idea.asset,
      note: idea.hook,
      status: "Planned",
    });
  }

  return calendar;
}

function slotSpacing(slot: number, cadence: number) {
  const spread = Math.floor(5 / Math.max(1, cadence));
  return slot * Math.max(1, spread + 1);
}

function nextMonday() {
  const date = new Date();
  const day = date.getDay();
  const diff = (8 - day) % 7 || 7;
  date.setDate(date.getDate() + diff);
  date.setHours(9, 0, 0, 0);
  return date;
}

function buildExperiments(input: CampaignInputs) {
  const experiments = [
    `Run a ${input.campaignLength * input.cadence > 4 ? "weekly" : "bi-weekly"} live session recapping the best-performing post and invite questions.`,
    `Test CTA copy variations on ${input.platforms[0] ? platformMeta[input.platforms[0]].label : "Instagram"} using ${input.goal.toLowerCase()}-oriented language.`,
    `Launch a community prompt tied to "${input.pillars[0] ?? "the main pillar"}" and feature the top responses across platforms.`,
    `Spin the core hook into a lightweight paid boost to validate message-market fit.`,
  ];
  return experiments;
}

function buildRepurposingSuggestions(input: CampaignInputs) {
  return [
    "Turn the highest-performing carousel into an email newsletter hero story.",
    "Clip standout moments from UGC or interviews into a snackable reel compilation.",
    `Convert the best-performing thread into a downloadable checklist that feeds ${input.goal.toLowerCase()} goals.`,
    "Aggregate weekly stories into a monthly blog recap for SEO longevity.",
  ];
}

function buildMetricsChecklist(input: CampaignInputs) {
  const goal = input.goal;
  const baseMetrics = {
    Awareness: ["Reach", "Cost per mille", "New followers"],
    Engagement: ["Comments", "Shares", "Watch time"],
    "Lead Generation": ["Landing page conversion", "Email opt-ins", "Qualified replies"],
    "Product Launch": ["Waitlist signups", "Sales conversion", "Launch day sessions"],
    Community: ["Repeat contributors", "UGC volume", "Sentiment score"],
  };

  const focusMetrics = baseMetrics[goal] ?? ["Reach", "Saves", "Click-through rate"];
  return focusMetrics.map(
    (metric) =>
      `Set up a weekly dashboard to monitor ${metric.toLowerCase()} with annotations about experiments.`,
  );
}

function pickFrom<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function cleanHash(value: string) {
  return `#${value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .replace(/^#+/, "")}`;
}

function capitalizeFirst(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

