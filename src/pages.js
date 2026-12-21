export const SITE = {
  domain: "macrocounter.app",
  brand: "Macro Counter",
  year: 2027
};

export const PAGES = [
  {
    slug: "",
    title: "Macro Counter: Free Macro Calculator & Tracker (2027)",
    meta: "Calculate daily protein, carbs, and fat with Mifflin-St Jeor, linked 100% sliders, SVG ring, and local meal log.",
    h1: "Macro Counter: Precision Macro Calculator & Daily Tracker",
    eyebrow: "Athletic Nutrition Lab • Metric & Imperial • 100% Local",
    lead: "Compute your exact BMR, TDEE, and daily grams of protein, carbs, and fat across six training presets — then log meals locally in your browser.",
    widget: "macro-lab",
    preset: "cutting",
    sections: [
      {
        h2: "Why Tracking Macros Outperforms Calories Alone",
        body: `<p>Total calories govern whether your body weight moves up or down, while macronutrient distribution governs <em>what</em> that weight change is made of — lean muscle retention, gym performance, and day-to-day hunger. Two 2,000-calorie diets feel completely different when one supplies 170g of protein and the other supplies 65g.</p>
        <p>Our interactive Macro Lab above computes your Mifflin-St Jeor resting burn, applies your activity factor, and locks Protein, Carbs, and Fat percentages to always total 100%. Every gram readout updates live using standard Atwater factors (<code>4 kcal/g</code> protein, <code>4 kcal/g</code> carbs, <code>9 kcal/g</code> fat).</p>`
      },
      {
        h2: "Pre-Configured Macro Calculators & Guides (2027)",
        body: `<div class="link-grid">
          <a class="link-card" href="/cutting-macros"><strong>Cutting Macros</strong><span>High-protein deficit split to protect lean mass.</span></a>
          <a class="link-card" href="/bulking-macros"><strong>Lean Bulking Macros</strong><span>Controlled surplus fueled by higher carbs.</span></a>
          <a class="link-card" href="/keto-macros"><strong>Keto Macros</strong><span>Classic 70% fat / 25% protein / 5% carb split.</span></a>
          <a class="link-card" href="/high-protein-macros"><strong>High-Protein Macros</strong><span>40/35/25 satiety-first athletic split.</span></a>
          <a class="link-card" href="/protein-calculator"><strong>Protein Calculator</strong><span>Exact daily protein range by body weight &amp; goal.</span></a>
          <a class="link-card" href="/macro-ratio-chart"><strong>Macro Ratio Chart</strong><span>Compare every major split side by side.</span></a>
        </div>`
      }
    ],
    faq: [
      { q: "How does Macro Counter calculate daily calories and macros?", a: "We compute Basal Metabolic Rate using the Mifflin-St Jeor equation, multiply by your selected activity factor to estimate TDEE, apply your goal calorie offset, and convert your chosen P/C/F percentages into grams at 4, 4, and 9 kcal per gram." },
      { q: "Is my daily meal macro log saved privately?", a: "Yes. All logged meals stay strictly in your browser's localStorage with zero accounts or server uploads." },
      { q: "Which macro ratio is best for fat loss?", a: "Most lifters and active adults do best with 35–40% protein (roughly 0.8–1.0g per pound of body weight), 25–30% fat for hormone support, and the remaining calories in carbohydrates." }
    ]
  },
  {
    slug: "cutting-macros",
    title: "Cutting Macros Calculator: Fat Loss Ratios (2027)",
    meta: "Calculate your exact cutting macros to lose body fat while preserving lean muscle mass. Free interactive tool.",
    h1: "Cutting Macros Calculator (2027)",
    eyebrow: "Preset: Fat Loss / Cutting (35P / 35C / 30F)",
    lead: "Pre-configured for a 500 kcal daily deficit with elevated protein to protect strength and muscle tissue during a cut.",
    widget: "macro-lab",
    preset: "cutting",
    sections: [
      {
        h2: "Dialing In Your Cutting Split",
        body: `<p>During a cutting phase, protein needs actually rise compared to maintenance because your body has fewer incoming calories to spare. Keeping protein at 35% of calories (or ~1.8–2.2g per kg of body weight) while keeping dietary fat above 0.6g/kg gives you enough energy to keep lifting heavy while body fat drops steadily.</p>
        <p>Need to look up meal calories quickly? Pair your targets with our plain-English meal counter at <a href="https://aicaloriecounter.app">AI Calorie Counter</a> or check packaged food labels on <a href="https://caloriescanner.app">Calorie Scanner</a>.</p>`
      }
    ]
  },
  {
    slug: "bulking-macros",
    title: "Bulking Macros Calculator: Lean Muscle Ratios (2027)",
    meta: "Compute lean bulking macros with a controlled +300 kcal surplus and carb-forward split for strength training.",
    h1: "Lean Bulking Macros Calculator (2027)",
    eyebrow: "Preset: Lean Bulk (30P / 45C / 25F)",
    lead: "Fuel hypertrophy and progressive overload with a controlled +300 kcal surplus without unnecessary fat gain.",
    widget: "macro-lab",
    preset: "bulking",
    sections: [
      {
        h2: "Why Carbohydrates Drive Better Lean Bulks",
        body: `<p>Once protein hits ~1.6–2.0g/kg and dietary fat covers essential needs (~20–25% of calories), directing extra surplus calories toward carbohydrates refills muscle glycogen, supports higher training volume, and improves recovery between sessions.</p>`
      }
    ]
  },
  {
    slug: "keto-macros",
    title: "Keto Macros Calculator: 70/25/5 Ketogenic Split (2027)",
    meta: "Calculate your daily ketogenic macros in grams: 70% fat, 25% protein, and 5% carbs with live slider tuning.",
    h1: "Keto Macros Calculator (2027)",
    eyebrow: "Preset: Ketogenic (25P / 5C / 70F)",
    lead: "Pre-set to a 5% carbohydrate ceiling with moderate protein and 70% dietary fat, customizable to your exact calorie target.",
    widget: "macro-lab",
    preset: "keto",
    sections: [
      {
        h2: "Setting Practical Keto Carbohydrate Limits",
        body: `<p>Most standard ketogenic diets keep net carbohydrates between 20g and 35g per day (roughly 5% of total calories for a 1,800–2,200 kcal target). Remember that dietary fat carries 9 kcal per gram — more than double protein or carbs — so total calories still govern whether you lose or maintain weight on keto.</p>`
      }
    ]
  },
  {
    slug: "high-protein-macros",
    title: "High-Protein Macros Calculator: 40/35/25 Split (2027)",
    meta: "Calculate a 40% protein, 35% carb, 25% fat macro split for maximum satiety, fat loss, and muscle retention.",
    h1: "High-Protein Macros Calculator (2027)",
    eyebrow: "Preset: High-Protein (40P / 35C / 25F)",
    lead: "A satiety-focused athletic macro split that anchors every meal around lean protein while keeping carbs available for training.",
    widget: "macro-lab",
    preset: "high-protein",
    sections: [
      {
        h2: "Making 40% Protein Practical Every Day",
        body: `<p>Hitting 40% of calories from protein works best when you split it evenly across four feedings (for example, 35–45g of protein per meal from eggs, Greek yogurt, chicken breast, fish, tofu, cottage cheese, or whey isolate). See our <a href="/guides/protein-per-pound-guide">Protein Per Pound Guide</a> for evidence-based intake ranges.</p>`
      }
    ]
  },
  {
    slug: "weight-loss-macros",
    title: "Weight Loss Macros Calculator & Daily Targets (2027)",
    meta: "Find balanced weight loss macros in grams per day using Mifflin-St Jeor TDEE and customizable protein/carb/fat ratios.",
    h1: "Weight Loss Macros Calculator (2027)",
    eyebrow: "Preset: Sustainable Fat Loss",
    lead: "Set a realistic calorie deficit paired with enough protein and fiber-rich carbohydrates to stay full between meals.",
    widget: "macro-lab",
    preset: "cutting",
    sections: [
      {
        h2: "The Simplest Rule for Weight Loss Macros",
        body: `<p>If tracking three separate macro numbers feels overwhelming at first, focus on just two anchors: hit your <strong>daily calorie ceiling</strong> and hit your <strong>minimum protein floor</strong>. Let carbohydrates and fats flex naturally day to day within your remaining calorie budget.</p>`
      }
    ]
  },
  {
    slug: "maintenance-macros",
    title: "Maintenance Macros Calculator: Hold Weight (2027)",
    meta: "Calculate your maintenance calories (TDEE) and balanced 30/40/30 macro split to hold weight and fuel training.",
    h1: "Maintenance Macros Calculator (2027)",
    eyebrow: "Preset: Maintenance (30P / 40C / 30F)",
    lead: "Ideal for diet breaks, post-cut stabilization, or holding your current physique while building strength.",
    widget: "macro-lab",
    preset: "maintenance",
    sections: [
      {
        h2: "Why Planned Maintenance Phases Matter",
        body: `<p>Spending 4–8 weeks at maintenance after a fat-loss block normalizes hunger hormones, restores gym output, and teaches you how to sustain your new body weight without rebounding.</p>`
      }
    ]
  },
  {
    slug: "body-recomposition-macros",
    title: "Body Recomposition Macros Calculator (2027)",
    meta: "Calculate high-protein body recomposition macros to lose fat and build lean muscle near maintenance calories.",
    h1: "Body Recomposition Macros Calculator (2027)",
    eyebrow: "Preset: Body Recomposition (38P / 37C / 25F)",
    lead: "A slight -150 kcal offset combined with high protein and progressive resistance training for gradual simultaneous fat loss and muscle gain.",
    widget: "macro-lab",
    preset: "recomp",
    sections: [
      {
        h2: "Who Gets the Best Results from Body Recomposition",
        body: `<p>Body recomposition works best for newer lifters, returning athletes regaining prior muscle, and anyone sitting near a moderate body-fat percentage who prefers steady visual progress over steep bulk-and-cut swings.</p>`
      }
    ]
  },
  {
    slug: "protein-calculator",
    title: "Protein Calculator: Daily Grams by Body Weight (2027)",
    meta: "Calculate your daily protein requirement in grams based on body weight (kg or lb) and training goal.",
    h1: "Daily Protein Calculator (2027)",
    eyebrow: "Evidence-Based Protein Intake Estimator",
    lead: "Convert your body weight and goal into a practical daily protein range and per-meal target.",
    widget: "protein-calc",
    sections: [
      {
        h2: "How Daily Protein Targets Scale by Goal",
        body: `<p>Research in sports nutrition consistently places active individuals in the <strong>1.6–2.2 g/kg</strong> (0.7–1.0 g/lb) range for muscle growth and fat-loss retention, while sedentary adults typically need 1.0–1.2 g/kg to maintain lean tissue comfortably. If you carry significant excess body fat, base your calculation on your goal body weight or estimated lean mass rather than total scale weight.</p>`
      }
    ]
  },
  {
    slug: "macro-ratio-chart",
    title: "Macro Ratio Chart: Best Splits by Fitness Goal (2027)",
    meta: "Compare cutting, bulking, maintenance, high-protein, keto, and endurance macro ratio splits in one clear chart.",
    h1: "Macro Ratio Chart by Fitness Goal (2027)",
    eyebrow: "Quick-Reference Macro Splits",
    lead: "A clear reference table comparing the six most effective protein, carbohydrate, and fat splits.",
    sections: [
      {
        h2: "Standard Macro Splits Compared",
        body: `<div class="table-wrap"><table>
          <thead><tr><th>Goal / Style</th><th>Protein %</th><th>Carbs %</th><th>Fat %</th><th>Calorie Offset</th><th>Best Fit</th></tr></thead>
          <tbody>
            <tr><td><a href="/cutting-macros">Fat Loss / Cutting</a></td><td>35%</td><td>35%</td><td>30%</td><td>-500 kcal</td><td>Losing fat while keeping strength</td></tr>
            <tr><td><a href="/high-protein-macros">High-Protein</a></td><td>40%</td><td>35%</td><td>25%</td><td>-300 kcal</td><td>High hunger control &amp; lean retention</td></tr>
            <tr><td><a href="/maintenance-macros">Maintenance</a></td><td>30%</td><td>40%</td><td>30%</td><td>0 kcal</td><td>Holding weight &amp; steady energy</td></tr>
            <tr><td><a href="/bulking-macros">Lean Bulk</a></td><td>30%</td><td>45%</td><td>25%</td><td>+300 kcal</td><td>Hypertrophy &amp; progressive overload</td></tr>
            <tr><td><a href="/keto-macros">Ketogenic</a></td><td>25%</td><td>5%</td><td>70%</td><td>-300 kcal</td><td>Very low-carb ketosis protocols</td></tr>
            <tr><td>Balanced Athlete</td><td>30%</td><td>50%</td><td>20%</td><td>+150 kcal</td><td>High-volume endurance &amp; CrossFit</td></tr>
          </tbody>
        </table></div>`
      }
    ]
  },
  {
    slug: "guides/how-to-calculate-macros",
    title: "How to Calculate Macros Step by Step (2027)",
    meta: "Learn the exact math to calculate BMR, TDEE, and daily grams of protein, carbs, and fat from scratch.",
    h1: "How to Calculate Macros Step by Step (2027)",
    eyebrow: "Nutrition Math Guide",
    lead: "Four straightforward steps turn your body stats and activity level into daily gram targets you can actually follow.",
    sections: [
      {
        h2: "The 4-Step Macro Formula",
        body: `<ol>
          <li><strong>Calculate BMR (Mifflin-St Jeor):</strong> <code>10 × kg + 6.25 × cm − 5 × age + 5</code> (men) or <code>− 161</code> (women).</li>
          <li><strong>Multiply by Activity Factor (1.2 to 1.9):</strong> This gives your estimated maintenance TDEE.</li>
          <li><strong>Apply Your Goal Offset:</strong> Subtract 300–500 kcal for fat loss, hold at 0 for maintenance, or add 200–350 kcal for a lean bulk.</li>
          <li><strong>Convert Calories to Grams:</strong> Divide protein calories by <code>4</code>, carbohydrate calories by <code>4</code>, and fat calories by <code>9</code>.</li>
        </ol>
        <p>Skip the manual arithmetic anytime using our interactive <a href="/">Macro Counter</a>.</p>`
      }
    ]
  },
  {
    slug: "guides/protein-per-pound-guide",
    title: "Protein Per Pound Guide: How Much Do You Need? (2027)",
    meta: "Evidence-based protein per pound (and per kg) recommendations for fat loss, muscle gain, and healthy aging.",
    h1: "Protein Per Pound Guide (2027)",
    eyebrow: "Sports Nutrition Guide",
    lead: "Clear up the confusion between the 0.36 g/lb RDA minimum and the 0.7–1.0 g/lb athletic target.",
    sections: [
      {
        h2: "Minimum to Avoid Deficiency vs. Optimal for Body Composition",
        body: `<p>The US RDA of 0.8 g/kg (0.36 g/lb) is a baseline floor to prevent nitrogen deficiency in sedentary adults — not an optimal intake for active people lifting weights or dieting. For muscle retention during fat loss and hypertrophy during training blocks, most sports nutrition guidelines converge around <strong>0.7–1.0 grams per pound of target body weight</strong> (1.6–2.2 g/kg).</p>
        <p>Compute your exact range in seconds with our <a href="/protein-calculator">Daily Protein Calculator</a>.</p>`
      }
    ]
  },
  {
    slug: "guides/iifym-flexible-dieting",
    title: "IIFYM & Flexible Dieting Guide for 2027",
    meta: "How If It Fits Your Macros (IIFYM) works, the 80/20 whole-food rule, and how to stay consistent without rigid bans.",
    h1: "IIFYM & Flexible Dieting Guide (2027)",
    eyebrow: "Sustainable Nutrition Strategy",
    lead: "Hit your protein, carb, fat, and fiber targets while keeping room for real life and social meals.",
    sections: [
      {
        h2: "The 80/20 Version of Flexible Dieting That Works",
        body: `<p>Flexible dieting ("If It Fits Your Macros") does not mean living on protein powder and candy. The sustainable version builds <strong>80–85% of your daily calories from minimally processed whole foods</strong> (lean proteins, fruits, vegetables, whole grains, legumes, healthy fats) to cover vitamins, minerals, and fiber, while using the remaining 15–20% flexibly so you never feel trapped by all-or-nothing food bans.</p>`
      }
    ]
  },
  {
    slug: "guides/carb-cycling-macros",
    title: "Carb Cycling Macros: High vs Low Carb Days (2027)",
    meta: "Learn how to alternate high-carb training days and low-carb rest days while keeping weekly calories on target.",
    h1: "Carb Cycling Macros Guide (2027)",
    eyebrow: "Advanced Macro Strategy",
    lead: "Match carbohydrate intake to your hardest training sessions while trimming carbs on rest days.",
    sections: [
      {
        h2: "How to Structure a Simple 2-Day Carb Cycle",
        body: `<p>Keep daily protein constant every day (~1.8–2.2 g/kg). On heavy lifting or long-run days, raise carbohydrates by 50–100g and trim dietary fat slightly to stay near maintenance. On rest or light-walk days, reduce carbohydrates and eat in a deeper deficit so your 7-day average still matches your goal.</p>`
      }
    ]
  },
  {
    slug: "about",
    title: "About Macro Counter: Formulas & Methodology",
    meta: "Learn how macrocounter.app computes BMR, TDEE, and macronutrient splits using Mifflin-St Jeor and Atwater factors.",
    h1: "About Macro Counter",
    eyebrow: "Methodology & Standards",
    lead: "Precision browser-based macro calculators with zero accounts, zero paywalls, and transparent formulas.",
    sections: [
      {
        h2: "Formulas & Sister Tools",
        body: `<p>All BMR estimates use the Mifflin-St Jeor equation, and all macro gram conversions use standard Atwater factors (4 kcal/g protein, 4 kcal/g carbohydrate, 9 kcal/g fat). For plain-English meal calorie counting, visit <a href="https://aicaloriecounter.app">aicaloriecounter.app</a>; for packaged food barcode scanning, visit <a href="https://caloriescanner.app">caloriescanner.app</a>.</p>`
      }
    ]
  },
  {
    slug: "privacy",
    title: "Privacy Policy: Zero Accounts & Local Browser Data",
    meta: "macrocounter.app runs 100% client-side and saves your meal macro log strictly inside your browser localStorage.",
    h1: "Privacy Policy",
    eyebrow: "Client-Side Privacy",
    lead: "Your body stats, macro targets, and daily meal entries never leave your device.",
    sections: [
      {
        h2: "Local Storage Only",
        body: `<p>Every calculation runs locally in JavaScript in your browser. Your logged meals are saved only to your browser's <code>localStorage</code> and can be cleared anytime with one click. We never ask for accounts, email addresses, or personal health profiles on a server.</p>`
      }
    ]
  }
];
