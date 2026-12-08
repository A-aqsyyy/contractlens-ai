export const SAMPLE_CONTRACTS = [
  {
    id: "saas-mvp",
    title: "SaaS Web App MVP Agreement",
    client: "NexaFlow Labs",
    contractType: "Fixed-Price Development Contract",
    riskScore: 74,
    riskLevel: "High Risk",
    summary:
      "Contains unlimited revision loops, net-60 delayed payout, and full IP transfer prior to final payment.",
    extractedTerms: {
      payment: "Net-60 (0% Upfront)",
      revisions: "Unlimited until satisfied",
      ipRights: "Immediate upon creation",
      timeline: "21 Days (Strict penalty)",
    },
    badges: [
      { label: "Unlimited Revisions", severity: "High Risk" },
      { label: "Zero Upfront Deposit", severity: "High Risk" },
      { label: "IP Transfer Trap", severity: "Medium Risk" },
      { label: "Confidentiality Standard", severity: "Safe Clause" },
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Scope Audited",
        status: "completed",
        note: "Detected 3 high-impact freelancer traps across payment, scope, and IP ownership.",
      },
      {
        step: 2,
        title: "Red Flags Flagged",
        status: "completed",
        note: "Unlimited revisions + Net-60 payout creates high unpaid-work exposure.",
      },
      {
        step: 3,
        title: "Counter-Clauses Ready",
        status: "active",
        note: "Copy the 3 recommended protective counter-clauses from the breakdown below.",
      },
      {
        step: 4,
        title: "Milestone Split",
        status: "pending",
        note: "Propose 40% upfront, 30% staging beta, and 30% before final production handover.",
      },
      {
        step: 5,
        title: "Safe to Sign",
        status: "pending",
        note: "Sign only after revision cap (2 rounds) and IP-on-payment terms are updated.",
      },
    ],
    clauses: [
      {
        id: "c1",
        category: "Scope & Revisions",
        severity: "High Risk",
        originalText:
          "Contractor agrees to provide unlimited design and code revisions until Client is 100% satisfied with the final product.",
        riskReason:
          "Without a revision cap or change-order rate, the client can keep requesting new features indefinitely for the original fixed fee.",
        counterClause:
          "Includes up to two (2) rounds of consolidated revisions within the agreed scope. Additional revisions or out-of-scope features will be billed at $45/hr upon written approval.",
      },
      {
        id: "c2",
        category: "Payment Terms",
        severity: "High Risk",
        originalText:
          "Total project fee of $2,400 shall be paid within 60 days following final deployment and Client sign-off.",
        riskReason:
          "Zero upfront deposit combined with Net-60 terms shifts 100% of financial risk onto you for nearly three months.",
        counterClause:
          "Payment shall be split into milestones: 40% ($960) upfront prior to kickoff, 30% ($720) upon staging demo approval, and 30% ($720) within 7 days of final delivery.",
      },
      {
        id: "c3",
        category: "IP & Source Code",
        severity: "Medium Risk",
        originalText:
          "All source code, UI assets, and repositories become sole property of Client immediately as they are written.",
        riskReason:
          "Client owns your code even if they cancel mid-project or delay final payment.",
        counterClause:
          "Full intellectual property rights and production repository ownership transfer to Client upon receipt of final milestone payment in full.",
      },
    ],
    categoryScores: [
      { name: "Scope Creep Exposure", score: 85, color: "bg-rose-500" },
      { name: "Payment Safety Risk", score: 80, color: "bg-rose-500" },
      { name: "IP Ownership Protection", score: 62, color: "bg-amber-500" },
      { name: "Termination Fairness", score: 35, color: "bg-emerald-500" },
    ],
    rawText: `MASTER FREELANCE SERVICES AGREEMENT
Client: NexaFlow Labs | Fee: $2,400 Fixed
1. Scope & Revisions: Contractor agrees to provide unlimited design and code revisions until Client is 100% satisfied with the final product.
2. Payment Terms: Total project fee of $2,400 shall be paid within 60 days following final deployment and Client sign-off.
3. Intellectual Property: All source code, UI assets, and repositories become sole property of Client immediately as they are written.
4. Confidentiality: Both parties agree to keep proprietary business information confidential for 2 years.`,
  },
  {
    id: "fiverr-brief",
    title: "AI Chatbot & Landing Page Client Brief",
    client: "BrightCart E-Commerce",
    contractType: "Fiverr / Direct Client Message",
    riskScore: 48,
    riskLevel: "Medium Risk",
    summary:
      "Reasonable timeline, but 'all-in-one AI assistant' and 'ongoing maintenance' are loosely defined without limits.",
    extractedTerms: {
      payment: "50% Upfront / 50% Delivery",
      revisions: "Not specified",
      ipRights: "On completion",
      timeline: "10 Days",
    },
    badges: [
      { label: "Vague AI Scope", severity: "Medium Risk" },
      { label: "Hidden Support Clause", severity: "Medium Risk" },
      { label: "50% Upfront Deposit", severity: "Safe Clause" },
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Scope Audited",
        status: "completed",
        note: "50% upfront payment is healthy, but AI training data & post-launch support need boundaries.",
      },
      {
        step: 2,
        title: "Red Flags Flagged",
        status: "completed",
        note: "Detected ambiguous 'post-launch bug & update support' wording.",
      },
      {
        step: 3,
        title: "Counter-Clauses Ready",
        status: "active",
        note: "Define exact AI knowledge base size and 14-day bug-fix window.",
      },
      {
        step: 4,
        title: "Milestone Split",
        status: "pending",
        note: "Keep 50/50 split and attach a clear 6-item deliverable checklist.",
      },
      {
        step: 5,
        title: "Safe to Sign",
        status: "pending",
        note: "Ready to accept once scope checklist is confirmed in chat.",
      },
    ],
    clauses: [
      {
        id: "b1",
        category: "AI Deliverable Scope",
        severity: "Medium Risk",
        originalText:
          "Build a smart AI support bot trained on all our store products, policies, and future catalog updates.",
        riskReason:
          "'Future catalog updates' implies ongoing manual retraining without recurring compensation.",
        counterClause:
          "Includes initial AI knowledge-base setup for up to 50 product pages/FAQs. Future catalog syncing or ongoing updates can be added via a monthly retainer.",
      },
      {
        id: "b2",
        category: "Post-Launch Support",
        severity: "Medium Risk",
        originalText:
          "Freelancer will handle any fixes and tweaks needed after the site goes live.",
        riskReason:
          "Open-ended post-launch 'tweaks' can turn into weeks of free feature additions.",
        counterClause:
          "Includes 14 calendar days of complimentary bug-fix support covering agreed specifications after launch.",
      },
    ],
    categoryScores: [
      { name: "Scope Creep Exposure", score: 58, color: "bg-amber-500" },
      { name: "Payment Safety Risk", score: 22, color: "bg-emerald-500" },
      { name: "IP Ownership Protection", score: 30, color: "bg-emerald-500" },
      { name: "Termination Fairness", score: 45, color: "bg-amber-500" },
    ],
    rawText: `Hi! Looking for a Next.js developer to build a high-converting landing page + smart AI support bot trained on all our store products, policies, and future catalog updates. Budget is $850 (50% upfront, 50% on delivery) in 10 days. Freelancer will handle any fixes and tweaks needed after the site goes live.`,
  },
];