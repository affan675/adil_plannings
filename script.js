// Data Store for Phase Systems
        const phasesData = {
            1: {
                title: "PHASE 01: BurstBamb (Bamboo Manufacturing)",
                desc: "Revising regional sourcing metrics, targeting scalable raw bamboo distribution networks, processing components into modern ecological utensils and structures.",
                logistics: "Local transport optimization inside West Bengal and nearby hubs. Building raw-stock relationships with farm operators.",
                engineering: "Understanding processing machinery parameters, chemical treatments for longevity (such as borax-boric acid treatments), and tooling standards.",
                challenges: "High moisture content, risk of post-harvest insect infestation, and raw transportation costs before secondary processing.",
                aiAdvice: "Do not build raw-production assets first. Instead, develop custom trading linkages. Test the market with small-scale processed bamboo utensils using local craftsmen, analyze buyer retention, and then step into setting up manufacturing factories."
            },
            2: {
                title: "PHASE 02: Eco Bricks Manufacturing",
                desc: "Using solid waste by-products, fly ash, slag, or sand binders to develop durable carbon-negative bricks for regional civil development projects.",
                logistics: "Requires high-load machinery transport and agreements with power plants or industrial hubs for raw fly-ash sourcing.",
                engineering: "Configuring concrete mixture structures, hydraulic pressure ratios (tons/sq inch), and testing structural compression limits.",
                challenges: "High capital requirements for massive hydraulic presses and competition with low-cost traditional clay brick kilns.",
                aiAdvice: "Before assembling an Eco Brick plant, target real-estate constructors. Create standard sample block runs. Since clay bricks are environmentally destructive, position Eco Bricks as long-term cost-efficient alternatives with zero chemical wastage."
            },
            3: {
                title: "PHASE 03: Regional Fish Feed Processing",
                desc: "Sourcing rich organic waste components and protein supplements to formulate highly nutritious, balanced feed formulations for local aquaculture operators.",
                logistics: "Bulk raw materials must be sourced from organic processors (such as oil mills or farm surplus hubs). Sourcing must be stable.",
                engineering: "Formulating optimal feed rations (32% crude protein targets, optimal fat ratios), utilizing wet or dry pelleting extrusion systems.",
                challenges: "Moisture levels above 10% can cause fast decay in stored feeds. Fish farming seasons dictate sharp demand shifts.",
                aiAdvice: "Begin by validating fish feed requirements through extensive conversations with local pond operators. Find where they face issues with present options (such as digestibility or cost). Craft smaller pilot batches using manual pelleting machinery and measure feed conversion ratios (FCRs) before large scale factory setup."
            },
            4: {
                title: "PHASE 04: Industrial Jute Processing",
                desc: "Upgrading traditional jute fibers into premium modern sustainable packaging, textiles, and composite structural materials.",
                logistics: "Sourcing from regional West Bengal farms (the leading globally recognized jute production hub) guarantees excellent competitive supply chains.",
                engineering: "Advanced fiber softening, carding, drawing, spinning, and weaving logic. Chemical integration to produce waterproof properties.",
                challenges: "Outdated manual retting processes slow down sourcing speed and can hurt initial quality metrics.",
                aiAdvice: "Since you are in West Bengal (the global epicenter of Jute), build high-value products rather than traditional sacks. Create modern bags or architectural partitions, using contemporary geometric design. Swarup can handle graphics, while your software pipelines track raw jute inventories."
            },
            5: {
                title: "PHASE 05: Global Ventures & Bulk Exports",
                desc: "Merging all four physical industries with complex software tracking tools, establishing a global export trade platform to ship local eco-materials worldwide.",
                logistics: "Sea-port freight handling, clearance, global shipping paperwork, international multi-currency processing.",
                engineering: "Distributed supply inventory networks, building complex custom CRM tools using Python backend servers and SQL/JSON engines to manage trade data.",
                challenges: "Fierce international quality certifications, maritime logistics delays, global trade currency variances.",
                aiAdvice: "This phase acts as your eventual polymath crowning achievement. It combines all your industrial sectors under one large-scale digital dashboard. Build customized trade logic early in Class 12, allowing global distributors to buy directly."
            }
        };

        // Function to handle phase switching on the UI
        function selectPhase(phaseId) {
            // Update button states
            document.querySelectorAll('.phase-btn').forEach(btn => {
                btn.className = "phase-btn p-3 rounded-lg border text-xs code-font text-left transition-all duration-200 border-brand-border bg-brand-card text-brand-textMuted hover:border-slate-700";
            });
            
            const selectedBtn = document.getElementById(`btn-p${phaseId}`);
            if (selectedBtn) {
                selectedBtn.className = "phase-btn p-3 rounded-lg border text-xs code-font text-left transition-all duration-200 border-emerald-500 bg-emerald-500/10 text-emerald-400 font-bold";
            }

            const data = phasesData[phaseId];
            const badge = document.getElementById('phase-badge');
            badge.innerText = `PHASE 0${phaseId}: ACTIVE RUN`;

            const panel = document.getElementById('phase-content-panel');
            panel.innerHTML = `
                <div>
                    <h3 class="text-2xl font-bold text-white mb-2">${data.title}</h3>
                    <p class="text-slate-300 text-sm leading-relaxed">${data.desc}</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-brand-border/40">
                    <div>
                        <h4 class="text-xs font-bold text-emerald-400 code-font uppercase tracking-wider mb-2">// Logistics & Materials</h4>
                        <p class="text-slate-400 text-xs leading-relaxed">${data.logistics}</p>
                    </div>
                    <div>
                        <h4 class="text-xs font-bold text-emerald-400 code-font uppercase tracking-wider mb-2">// Process Engineering</h4>
                        <p class="text-slate-400 text-xs leading-relaxed">${data.engineering}</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-brand-border/40">
                    <div>
                        <h4 class="text-xs font-bold text-rose-400 code-font uppercase tracking-wider mb-2">// Systemic Risks & Challenges</h4>
                        <p class="text-slate-400 text-xs leading-relaxed">${data.challenges}</p>
                    </div>
                    <div>
                        <h4 class="text-xs font-bold text-amber-400 code-font uppercase tracking-wider mb-2">// Strategic AI Blueprint</h4>
                        <p class="text-slate-300 text-xs leading-relaxed italic bg-slate-950 p-3 rounded border border-brand-border/40">${data.aiAdvice}</p>
                    </div>
                </div>
            `;
        }

        // Initialize with Phase 1
        selectPhase(1);

        // State variables for Tactical Sandbox
        let activeRatio = 'balanced';

        function setRatio(ratioType) {
            document.querySelectorAll('.ratio-btn').forEach(btn => {
                btn.className = "ratio-btn px-3 py-2 rounded border border-brand-border bg-slate-950 text-xs text-slate-300 hover:border-emerald-500/50";
            });
            const activeBtn = document.getElementById(`ratio-${ratioType}`);
            activeBtn.className = "ratio-btn px-3 py-2 rounded border border-emerald-500 bg-emerald-500/10 text-xs text-emerald-400 font-bold";
            activeRatio = ratioType;
        }

        // Update Slider Label Live
        const intensitySlider = document.getElementById('ai-intensity');
        const intensityLabel = document.getElementById('ai-intensity-label');
        intensitySlider.addEventListener('input', function() {
            if (this.value == 1) intensityLabel.innerText = "Low (Accelerator Only)";
            else if (this.value == 2) intensityLabel.innerText = "Medium (Architecture Code Review)";
            else if (this.value == 3) intensityLabel.innerText = "High (Copilot Framework Mode)";
        });

        // Interactive generation function based on Affan's requirements
        function generatePlan() {
            const focus = document.getElementById('sandbox-focus').value;
            const output = document.getElementById('compiler-output');
            const intensity = intensitySlider.value;

            // Loading screen simulation
            output.innerHTML = `
                <div class="space-y-4 code-font text-slate-400 text-sm animate-pulse">
                    <p class="text-emerald-400 font-bold">&gt;&gt; COMPILING STRATEGIC FOCUS: ${focus.toUpperCase()}...</p>
                    <p>&gt;&gt; APPLYING DUAL-TRACK TIME BALANCE CONFIGURATION: ${activeRatio.toUpperCase()}...</p>
                    <p>&gt;&gt; RESOLVING CRITICAL PATHS AND SYSTEM CONSTRAINTS...</p>
                </div>
            `;

            setTimeout(() => {
                let focusTitle = "";
                let objective = "";
                let executionSteps = [];
                let constructiveCriticism = "";
                let codeSnippet = "";

                if (focus === 'backend') {
                    focusTitle = "BACKEND CORE ENGINE (PYTHON + JSON DATABASE)";
                    objective = "Build lightweight, fully persistent backends without relying on resource-heavy databases first. Master data structures, REST APIs, and serialization logic.";
                    executionSteps = [
                        "<strong>First-Principles DB Logic:</strong> Write a custom Python class to manage file writing/reading safely using the standard library `json` module. Implement automatic backup mechanisms.",
                        "<strong>Concurrencies & Race Conditions:</strong> Introduce basic file-locking logic. Multiple write streams will corrupt flat JSON files. Build a custom request queue in Python to handle write commands sequentially.",
                        "<strong>REST API with FastAPI/Flask:</strong> Wrap your JSON file utilities with robust endpoints. Practice clean input validation using Python typings (like Pydantic) to prevent trash data injections."
                    ];
                    constructiveCriticism = "Do not rely on flat JSON databases as your long-term production architecture. They are beautiful for class projects, but once you hit more than 10 requests/sec, read-write latency and file locking will bottleneck your system. Treat JSON as a mental playground to learn CRUD logic. Upgrade immediately to SQLite for single-file local production once you scale.";
                    codeSnippet = `class JSONDatabase:
    def __init__(self, filepath="db.json"):
        self.filepath = filepath
        self._ensure_db_exists()

    def _ensure_db_exists(self):
        import os, json
        if not os.path.exists(self.filepath):
            with open(self.filepath, 'w') as f:
                json.dump({}, f)

    def write(self, key, value):
        import json
        with open(self.filepath, 'r+') as f:
            data = json.load(f)
            data[key] = value
            f.seek(0)
            json.dump(data, f, indent=4)
            f.truncate()`;
                } else if (focus === 'freelancing') {
                    focusTitle = "CLASS 9 FREELANCING INITIATION BLUEPRINT";
                    objective = "Launch a professional web development collective (Affan, Swarup, Lisan) with zero physical starting capital, proving skills through high-quality work and target client pipelines.";
                    executionSteps = [
                        "<strong>The Sandbox Portfolio:</strong> Before pitching local businesses, build 3 mock websites for local industries: a bamboo dealer landing page, a regional hotel reservation portal, and an agriculture logistics platform.",
                        "<strong>Value Hook Pitching:</strong> Do not pitch 'We will build you a website for money.' Instead, identify regional companies with outdated setups or non-existent sites. Send them a custom Figma/Canva wireframe (Swarup's designs) and an explainer animation (Lisan's asset) showing exactly what they are missing.",
                        "<strong>Clear Contracting Systems:</strong> Treat freelance like a real enterprise. Write clear service contracts mapping out milestones, feedback limits, and 50% upfront deposits."
                    ];
                    constructiveCriticism = "Freelancing is a market-driven sales game, not just a technical challenge. If you do not learn client communication, scope management, and professional negotiation, you will end up building websites for ₹2,000 for clients who demand endless revisions. Charge for value, never cheap out, and treat your team like professional contractors from day one.";
                    codeSnippet = `// Commercial Client Value Calculations
const calculateValueBasedPrice = (baseDevRate, estimatedValueAdded) => {
    // Pricing based on 10% of the value your software brings to their sales pipeline
    const valuePrice = estimatedValueAdded * 0.10;
    return Math.max(baseDevRate, valuePrice);
};`;
                } else if (focus === 'burstbamb') {
                    focusTitle = "PHASE 1: BURSTBAMB (BAMBOO SUPPLY CHAIN)";
                    objective = "Establish a profitable regional bamboo supply chain integration model using local agricultural relationships and software automation tracking.";
                    executionSteps = [
                        "<strong>Regional Supply Matrix:</strong> Draft a spreadsheet or custom local app listing local bamboo growers, their pricing per pole, transport rates per kilometer, and seasonal supply shifts.",
                        "<strong>Software-driven Supply Chains:</strong> Write a simple inventory and logistics optimizer in Python. Input transportation variables to determine the most cost-efficient hubs.",
                        "<strong>Pilot Product Distribution:</strong> Establish wholesale buyer relationships for premium bamboo products (crafts, building modules, eco-cups) before starting raw processing operations."
                    ];
                    constructiveCriticism = "Physical raw materials are brutal compared to software. Sourcing, climate variations, moisture loss during shipping, storage space, and decay will eat your margins immediately if you do not understand bulk material processing. Never lock yourself into heavy capital equipment loans at age 14. Start by acting as a middle-man trader to understand logistics margins before buying machinery.";
                    codeSnippet = `# Logistics Cost Optimization Model
def calculate_transport_cost(distance, weight, rate_per_ton_km):
    base_handling_fee = 500  # Local loading fees
    return base_handling_fee + (distance * weight * rate_per_ton_km)`;
                } else if (focus === 'academics') {
                    focusTitle = "ACADEMIC EXCELLENCE & TECH DUAL TRACK PROTOCOL";
                    objective = "Achieve the ideal integration of high-level school performance (JEE preparation) and strategic digital software building.";
                    executionSteps = [
                        "<strong>Structured Time-blocking:</strong> Allocate dedicated study blocks (Mathematics, Chemistry, Physics) during the high-energy hours of the day. Treat code development as an application of logical science, not a hobby.",
                        "<strong>First-Principles Scientific Coding:</strong> Write Python programs to solve physical equations (mechanics, trajectory, thermodynamics). Use mathematics inside code to internalize school curriculums.",
                        "<strong>The West Bengal Board Shift Plan:</strong> Prepare for the potential transition to the Class 9 state board with zero disruption to core JEE prep schedules."
                    ];
                    constructiveCriticism = "Do not fall into the trap of 'I am a programmer, so school does not matter.' Advanced math (calculus, linear algebra) and analytical physics are the absolute bedrock of high-level AI, computer graphics, and complex systems. If you fail to study, your software depth will be capped forever at basic CRUD web interfaces. Master mathematics; it is the ultimate language of engineering.";
                    codeSnippet = `# Physics Simulation - trajectory calculation as coding practice
def calculate_projectile_range(velocity, angle_degrees):
    import math
    g = 9.8  # acceleration due to gravity
    angle_rad = math.radians(angle_degrees)
    return (velocity ** 2 * math.sin(2 * angle_rad)) / g`;
                }

                // Compile and present results
                output.innerHTML = `
                    <div class="space-y-6 text-slate-300">
                        <!-- Header -->
                        <div class="pb-4 border-b border-brand-border/60">
                            <span class="text-xs text-brand-accent2 code-font font-bold tracking-widest">// COMPILED SYSTEM DECISION:</span>
                            <h3 class="text-xl font-extrabold text-white mt-1 uppercase tracking-tight">${focusTitle}</h3>
                            <p class="text-xs text-brand-textMuted mt-1 code-font">TIME ALLOCATION: ${activeRatio === 'academic' ? '70% Study / 30% Tech' : activeRatio === 'balanced' ? '50% Study / 50% Tech' : '30% Study / 70% Tech'}</p>
                        </div>

                        <!-- Objective -->
                        <div>
                            <h4 class="text-xs font-bold text-emerald-400 code-font uppercase tracking-wider mb-2">&gt; Core Strategic Objective:</h4>
                            <p class="text-sm text-slate-300 leading-relaxed">${objective}</p>
                        </div>

                        <!-- Steps -->
                        <div>
                            <h4 class="text-xs font-bold text-emerald-400 code-font uppercase tracking-wider mb-3">&gt; Step-by-Step Systemic Checklist:</h4>
                            <ul class="space-y-3 text-xs md:text-sm">
                                ${executionSteps.map((step, idx) => `
                                    <li class="flex items-start gap-2">
                                        <span class="text-emerald-400 font-bold code-font">0${idx+1}.</span>
                                        <span class="text-slate-300">${step}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>

                        <!-- Constructive Criticism -->
                        <div class="p-4 rounded-lg bg-rose-950/10 border border-rose-500/20 text-xs">
                            <h4 class="text-xs font-bold text-rose-400 code-font uppercase tracking-wider mb-2">// REALISTIC CHALLENGES & CRITIQUE (TRUTH INDEX)</h4>
                            <p class="text-slate-300 leading-relaxed">${constructiveCriticism}</p>
                        </div>

                        <!-- Code Sample -->
                        <div>
                            <h4 class="text-xs font-bold text-indigo-400 code-font uppercase tracking-wider mb-2">&gt; Structural Implementation Boilerplate:</h4>
                            <pre class="p-4 rounded bg-slate-950 border border-brand-border/60 text-xs text-indigo-300 overflow-x-auto code-font leading-relaxed">${codeSnippet}</pre>
                        </div>
                    </div>
                `;

            }, 800);
        }

        // Run default tactical plan once on start
        generatePlan();