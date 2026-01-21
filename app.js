const body = document.body;

const btnChats = document.getElementById("btnChats");
const btnTasks = document.getElementById("btnTasks");
const btnNewItem = document.getElementById("btnNewItem");

const leftTitle = document.getElementById("leftTitle");
const leftList = document.getElementById("leftList");

const centerTitle = document.getElementById("centerTitle");
const centerSubtitle = document.getElementById("centerSubtitle");
const centerBody = document.getElementById("centerBody");
const centerBadge = document.getElementById("centerBadge");
const contentHeader = document.querySelector(".content-header");

const stepsList = document.getElementById("stepsList");
const filesList = document.getElementById("filesList");

const composerInput = document.getElementById("composerInput");
const btnSend = document.getElementById("btnSend");
const composer = document.querySelector(".composer");

const suggestedPrompts = [
  // "Explain my replenishment variance",
  // "What tasks need my attention?",
  // "Help me prepare for an audit"
];

let mode = "welcome"; // "welcome" | "chats" | "tasks"

let chats = [
  { id: "c1", title: "Check data feeds status", meta: "Yesterday" },
  { id: "c2", title: "Analyze claims fallout reasons", meta: "2 days ago" },
  { id: "c3", title: "Analyze negative 340B accumulations", meta: "Last week" },
];

let tasks = {
  "contract-pharmacy": {
    label: "Contract Pharmacy",
    icon: "lucide:building-2",
    expanded: true,
    statuses: {
      new: {
        label: "New",
        expanded: true,
        tasks: [
          {
            id: "cp-n1",
            title: "Address E-Prescription data feed failures",
            meta: "High priority",
            steps: [
              { text: "Contact upstream feed source", meta: "Notify pharmacy IT team or interface vendor", done: false },
              { text: "Request file resubmission", meta: "Ask for corrected files for affected dates", done: false },
              { text: "Monitor post-resolution processing", meta: "Review file and record counts after resubmission", done: false },
            ],
            files: [
              { name: "erx_feed_history_7days.xlsx", type: "Generated" },
            ],
          }
        ]
      },
      "in-progress": {
        label: "In-Progress",
        expanded: true,
        tasks: [
          {
            id: "cp-ip1",
            title: "Cancel stalled Order Sent purchase orders",
            meta: "High priority",
            steps: [
              { text: "Review stalled purchase orders", meta: "Identify orders in Order Sent status over 2 days", done: true },
              { text: "Verify reorder status", meta: "Confirm items were successfully reordered in later POs", done: true },
              { text: "Cancel pending purchase orders", meta: "Cancel all 9 stalled POs to prevent duplicate replenishment", done: false },
            ],
            files: [{ name: "stalled_orders_summary.xlsx", type: "Generated" }],
          }
        ]
      },
      completed: {
        label: "Completed",
        expanded: false,
        tasks: []
      }
    }
  },
  "split-billing": {
    label: "Split Billing",
    icon: "lucide:receipt",
    expanded: false,
    statuses: {
      new: {
        label: "New",
        expanded: true,
        tasks: []
      },
      "in-progress": {
        label: "In-Progress",
        expanded: true,
        tasks: []
      },
      completed: {
        label: "Completed",
        expanded: false,
        tasks: []
      }
    }
  },
  "claims-connect": {
    label: "ClaimsConnect",
    icon: "lucide:link",
    expanded: false,
    statuses: {
      new: {
        label: "New",
        expanded: true,
        tasks: []
      },
      "in-progress": {
        label: "In-Progress",
        expanded: true,
        tasks: []
      },
      completed: {
        label: "Completed",
        expanded: false,
        tasks: []
      }
    }
  },
  "pbm": {
    label: "PBM",
    icon: "lucide:shield-check",
    expanded: false,
    statuses: {
      new: {
        label: "New",
        expanded: true,
        tasks: []
      },
      "in-progress": {
        label: "In-Progress",
        expanded: true,
        tasks: [
          {
            id: "pbm-ip1",
            title: "Onboard Amazon Pharmacy into your 340B contract pharmacy network",
            meta: "Low priority",
            steps: [
              { text: "Identify the high-dollar Amazon Pharmacy claims", meta: "Flag top claims by ingredient cost + potential 340B savings; confirm the dispensing pharmacy is Amazon Pharmacy.", done: true },
              { text: "Confirm Amazon Pharmacy is not currently in the covered entity's contract pharmacy network", meta: "Check current contract pharmacy roster / OPAIS active list for this covered entity + parent org.", done: true },
              { text: "Quantify opportunity + decide scope", meta: "Estimate recoverable savings (by drug/NDC, payor mix, claim volume); decide if this is mail-order only or includes specialty channel.", done: false },
              { text: "Collect onboarding identifiers and contacts", meta: "Gather pharmacy NPI/NCPDP/NABP/DEA, remittance identifiers, contracting contact, and preferred claim routing method.", done: false },
              { text: "Draft and execute a 340B Pharmacy Services Agreement (contract pharmacy agreement)", meta: "Define dispensing fees, data exchange, audit rights, replenishment model, compliance responsibilities, effective dates.", done: false },
            ],
            files: [
              { name: "amazon_pharmacy_high_dollar_claims.csv", type: "Generated" },
              { name: "amazon_pharmacy_340b_opportunity_summary.md", type: "Generated" },
              { name: "amazon_pharmacy_pharmacy_services_agreement_draft.md", type: "Draft" },
            ],
          },
          {
            id: "pbm-ip2",
            title: "Review formulary change opportunity for high-cost specialty drugs",
            meta: "High priority",
            steps: [
              { text: "Identify high-cost drugs with $30,000+ per fill", meta: "Analyze claims data to flag specialty drugs costing approximately $30,000 per fill or dispense.", done: true },
              { text: "Analyze utilization patterns and total plan spend", meta: "Calculate total annual spend, member count, and frequency of fills for identified high-cost drugs.", done: true },
              { text: "Research alternative products available at lower cost", meta: "Identify generics, biosimilars, or therapeutic alternatives with comparable efficacy and lower plan cost.", done: true },
              { text: "Compare clinical efficacy and safety profiles", meta: "Review clinical evidence, FDA approvals, and safety data for alternatives vs. current high-cost drugs.", done: false },
              { text: "Quantify potential cost savings opportunity", meta: "Calculate projected annual savings if members transition to lower-cost alternatives, accounting for utilization patterns.", done: false },
              { text: "Review findings with Pharmacy & Therapeutics (P&T) committee", meta: "Present analysis and recommendations for formulary changes or utilization management strategies.", done: false },
              { text: "Recommend formulary changes or utilization management", meta: "Propose specific formulary tier changes, prior authorization requirements, or step therapy protocols.", done: false },
            ],
            files: [
              { name: "high_cost_drug_utilization_analysis.csv", type: "Generated" },
              { name: "formulary_alternative_comparison.md", type: "Generated" },
              { name: "cost_savings_projection.md", type: "Generated" },
              { name: "formulary_change_recommendation.md", type: "Draft" },
            ],
          }
        ]
      },
      completed: {
        label: "Completed",
        expanded: false,
        tasks: []
      }
    }
  },
  "pharmacy-management": {
    label: "Pharmacy Management",
    icon: "lucide:database",
    expanded: false,
    statuses: {
      new: {
        label: "New",
        expanded: true,
        tasks: []
      },
      "in-progress": {
        label: "In-Progress",
        expanded: true,
        tasks: []
      },
      completed: {
        label: "Completed",
        expanded: false,
        tasks: []
      }
    }
  }
};

let activeChatId = null;  // null = show default state, user must explicitly select
let activeTaskId = null;  // null = show default state, user must explicitly select

// Helper function to find a task by ID across all sections and statuses
function findTaskById(taskId) {
  for (const section of Object.values(tasks)) {
    for (const status of Object.values(section.statuses)) {
      const task = status.tasks.find(t => t.id === taskId);
      if (task) return task;
    }
  }
  return null;
}

function updateComposerVisibility() {
  // Hide composer in tasks mode when no task is selected
  // Welcome mode hides composer via CSS, so we don't set inline styles for it
  if (mode === "tasks" && activeTaskId === null) {
    composer.style.display = "none";
  } else if (mode !== "welcome") {
    // Show composer in chats mode or when a task is selected
    // Remove inline style to let CSS handle welcome mode
    composer.style.display = "";
  }
}

function updateCenterHeader() {
  if (mode === "chats") {
    const chat = chats.find((c) => c.id === activeChatId);
    if (chat) {
      centerTitle.textContent = chat.title;
      centerSubtitle.textContent = chat.meta;
      // Hide badge in Chats mode - no active flag for chats
      centerBadge.style.display = "none";
    } else {
      // Empty header content when no chat is selected in chats mode
      // Keep header visible to maintain layout spacing
      centerTitle.textContent = "";
      centerSubtitle.textContent = "";
      centerBadge.style.display = "none";
    }
  } else {
    const task = findTaskById(activeTaskId);
    if (task) {
      centerTitle.textContent = task.title;
      centerSubtitle.textContent = "";
      // Use the meta directly as the badge text (e.g., "High priority")
      centerBadge.textContent = task.meta || "New";
      centerBadge.style.display = "";
    } else {
      // Empty header content when no task is selected in tasks mode
      // Keep header visible to maintain layout spacing
      centerTitle.textContent = "";
      centerSubtitle.textContent = "";
      centerBadge.style.display = "none";
    }
  }
  updateComposerVisibility();
}

function setMode(newMode) {
  mode = newMode;

  // Body class controls layout and right panel slide
  body.classList.toggle("mode-welcome", mode === "welcome");
  body.classList.toggle("mode-chats", mode === "chats");
  body.classList.toggle("mode-tasks", mode === "tasks");

  // Toggle UI buttons
  btnChats.classList.toggle("is-active", mode === "chats");
  btnTasks.classList.toggle("is-active", mode === "tasks");

  // Left title + composer placeholder
  if (mode === "chats") {
    leftTitle.textContent = "New Chat";
    leftTitle.style.display = "";
    btnNewItem.style.display = "";
    btnNewItem.setAttribute("aria-label", "New Chat");
    composerInput.placeholder = "Message Kareem…";
  } else if (mode === "tasks") {
    leftTitle.style.display = "none";
    btnNewItem.style.display = "none";
    composerInput.placeholder = "Get help from Kareem to complete this task…";
  }
  // Welcome mode doesn't need left title/composer updates since sidebar is hidden

  updateCenterHeader();
  renderLeftList();
  renderCenter();
  renderRightPanel();
}

function renderLeftList() {
  leftList.innerHTML = "";

  if (mode === "chats") {
    // Flat list rendering for chats
    chats.forEach((item) => {
      const div = document.createElement("div");
      div.className = "list-item";

      if (item.id === activeChatId) div.classList.add("is-active");

      div.innerHTML = `
        <div class="list-title">${item.title}</div>
        <div class="list-meta">${item.meta}</div>
      `;

      div.addEventListener("click", () => {
        activeChatId = item.id;
        updateCenterHeader();
        renderLeftList();
        renderCenter();
        renderRightPanel();
        updateComposerVisibility();
      });

      leftList.appendChild(div);
    });
  } else {
    // Flattened rendering for tasks - no status subsections
    Object.entries(tasks).forEach(([sectionKey, section]) => {
      const sectionDiv = document.createElement("div");
      sectionDiv.className = "task-section";
      sectionDiv.dataset.section = sectionKey;

      // Calculate total task count for section
      const totalCount = Object.values(section.statuses)
        .reduce((sum, status) => sum + status.tasks.length, 0);

      // Collect all tasks from all statuses, sorted by status priority (new → in-progress → completed)
      const allTasks = [];
      const statusOrder = ['new', 'in-progress', 'completed'];
      statusOrder.forEach(statusKey => {
        if (section.statuses[statusKey]) {
          section.statuses[statusKey].tasks.forEach(task => {
            allTasks.push({ ...task, status: statusKey, statusLabel: section.statuses[statusKey].label });
          });
        }
      });

      // Auto-expand sections that have tasks by default (unless user explicitly collapsed them)
      const shouldExpand = totalCount > 0 && !section._userCollapsed ? true : section.expanded;

      sectionDiv.innerHTML = `
        <button class="task-section-header ${shouldExpand ? 'is-expanded' : ''}">
          <iconify-icon icon="lucide:chevron-down" class="section-chevron"></iconify-icon>
          <iconify-icon icon="${section.icon}" class="section-icon"></iconify-icon>
          <span class="section-label">${section.label}</span>
          <span class="section-count">${totalCount}</span>
        </button>
        <div class="task-section-content">
          ${allTasks.map(task => renderTaskItem(task)).join('')}
        </div>
      `;

      // Add click handler for section header
      const header = sectionDiv.querySelector('.task-section-header');
      header.addEventListener('click', () => toggleSection(sectionKey));

      leftList.appendChild(sectionDiv);
    });

    // Add click handlers for task items
    addTaskItemHandlers();
  }
}

function renderTaskItem(task) {
  const isActive = task.id === activeTaskId;
  const statusKey = task.status || 'new';
  const statusLabel = task.statusLabel || 'New';
  const statusClass = `status-${statusKey === 'in-progress' ? 'in-progress' : statusKey}`;
  
  return `
    <div class="list-item ${isActive ? 'is-active' : ''}" data-task-id="${task.id}">
      <div class="list-item-header">
        <div class="list-title">${task.title}</div>
        <span class="task-status-badge ${statusClass}">${statusLabel}</span>
      </div>
      <div class="list-meta">${task.meta}</div>
    </div>
  `;
}

function toggleSection(sectionKey) {
  const section = tasks[sectionKey];
  const totalCount = Object.values(section.statuses)
    .reduce((sum, status) => sum + status.tasks.length, 0);
  
  section.expanded = !section.expanded;
  
  // Track if user explicitly collapsed a section with tasks
  if (!section.expanded && totalCount > 0) {
    section._userCollapsed = true;
  } else if (section.expanded) {
    section._userCollapsed = false;
  }
  
  renderLeftList();
}

function addTaskItemHandlers() {
  // Task item click handlers
  document.querySelectorAll('.task-section-content .list-item').forEach(item => {
    item.addEventListener('click', () => {
      activeTaskId = item.dataset.taskId;
      updateCenterHeader();
      renderLeftList();
      renderCenter();
      renderRightPanel();
      updateComposerVisibility();
    });
  });
}

// Helper function to get total pending task count
function getPendingTaskCount() {
  let count = 0;
  for (const section of Object.values(tasks)) {
    for (const [statusKey, status] of Object.entries(section.statuses)) {
      if (statusKey !== "completed") {
        count += status.tasks.length;
      }
    }
  }
  return count;
}

// Helper function to count tasks by specific status
function countTasksByStatus(statusKey) {
  let count = 0;
  for (const section of Object.values(tasks)) {
    if (section.statuses[statusKey]) {
      count += section.statuses[statusKey].tasks.length;
    }
  }
  return count;
}

// Helper function to get task summary statistics
function getTaskSummaryStats() {
  const newCount = countTasksByStatus("new");
  const inProgressCount = countTasksByStatus("in-progress");
  const completedCount = countTasksByStatus("completed");
  const pendingCount = newCount + inProgressCount;
  
  return {
    new: newCount,
    inProgress: inProgressCount,
    completed: completedCount,
    pending: pendingCount
  };
}

// Helper function to get featured tasks for preview (prioritize high-priority, then new, then in-progress)
function getFeaturedTasks(maxCount = 3) {
  const allTasks = [];
  
  // Collect all tasks with their section and status info
  for (const [sectionKey, section] of Object.entries(tasks)) {
    for (const [statusKey, status] of Object.entries(section.statuses)) {
      if (statusKey !== "completed") {
        status.tasks.forEach(task => {
          allTasks.push({
            ...task,
            sectionKey,
            sectionLabel: section.label,
            sectionIcon: section.icon,
            status: statusKey,
            statusLabel: status.label
          });
        });
      }
    }
  }
  
  // Sort by priority (High > Low) and then by status (New > In-Progress)
  allTasks.sort((a, b) => {
    // First, prioritize by priority (High priority comes first)
    const priorityOrder = { "High priority": 0, "Low priority": 1, "New": 2 };
    const aPriority = priorityOrder[a.meta] ?? 2;
    const bPriority = priorityOrder[b.meta] ?? 2;
    if (aPriority !== bPriority) {
      return aPriority - bPriority;
    }
    
    // Then by status (New > In-Progress)
    const statusOrder = { "new": 0, "in-progress": 1 };
    const aStatus = statusOrder[a.status] ?? 1;
    const bStatus = statusOrder[b.status] ?? 1;
    return aStatus - bStatus;
  });
  
  // Return top N tasks
  return allTasks.slice(0, maxCount);
}

// Render task summary section for welcome screen
function renderTaskSummary(stats, featuredTasks) {
  // Don't show summary if there are no featured tasks
  if (featuredTasks.length === 0) {
    return '';
  }

  const taskCardsHTML = featuredTasks.map(task => {
    const completedSteps = task.steps.filter(s => s.done).length;
    const totalSteps = task.steps.length;
    const progressPercent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
    const priorityClass = task.meta === "High priority" ? "priority-high" : task.meta === "Low priority" ? "priority-low" : "";
    const priorityLabel = task.meta === "High priority" ? "High Priority" : task.meta === "Low priority" ? "Low Priority" : task.statusLabel;
    
    // Truncate title if too long
    const displayTitle = task.title.length > 60 ? task.title.substring(0, 60) + "..." : task.title;
    
    // Get first step text for context
    const firstStepText = task.steps.length > 0 ? task.steps[0].text : "";
    const displayContext = firstStepText.length > 80 ? firstStepText.substring(0, 80) + "..." : firstStepText;

    return `
      <div class="task-preview-card" data-task-id="${task.id}">
        <div class="task-preview-header">
          <div class="task-preview-icon">
            <iconify-icon icon="${task.sectionIcon}"></iconify-icon>
          </div>
          <div class="task-preview-meta">
            <span class="task-preview-section">${task.sectionLabel}</span>
            <span class="task-preview-priority ${priorityClass}">${priorityLabel}</span>
          </div>
        </div>
        <h3 class="task-preview-title">${displayTitle}</h3>
        ${displayContext ? `<p class="task-preview-context">${displayContext}</p>` : ''}
        <div class="task-preview-progress">
          <div class="task-preview-progress-bar">
            <div class="task-preview-progress-fill" style="width: ${progressPercent}%"></div>
          </div>
          <span class="task-preview-progress-text">${completedSteps} of ${totalSteps} steps</span>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="welcome-task-summary">
      <div class="task-summary-header">
        <h2 class="task-summary-title">Your Tasks at a Glance</h2>
      </div>
      <div class="task-summary-preview-wrapper">
        <button class="carousel-nav-btn prev" aria-label="Previous tasks" disabled>
          <iconify-icon icon="lucide:chevron-left"></iconify-icon>
        </button>
        <div class="task-summary-preview">
          ${taskCardsHTML}
        </div>
        <button class="carousel-nav-btn next" aria-label="Next tasks">
          <iconify-icon icon="lucide:chevron-right"></iconify-icon>
        </button>
      </div>
    </div>
  `;
}

function renderCenter() {
  centerBody.innerHTML = "";

  if (mode === "welcome") {
    const pendingTaskCount = getPendingTaskCount();
    const stats = getTaskSummaryStats();
    const featuredTasks = getFeaturedTasks(10); // Show all tasks (increased from 3 to ensure all are shown)
    const taskSummaryHTML = renderTaskSummary(stats, featuredTasks);

    centerBody.innerHTML = `
      <div class="welcome-container">
        <div class="welcome-content">
          <img src="./Kareem logo cut.png" alt="Kareem" class="welcome-avatar" />

          <h1 class="welcome-greeting">Hi Lynn, how can I help you today?</h1>

          <div class="welcome-actions">
            <button class="welcome-action" data-action="chats">
              <iconify-icon icon="lucide:message-square"></iconify-icon>
              View your chats
            </button>
            <button class="welcome-action" data-action="tasks">
              <iconify-icon icon="lucide:list-checks"></iconify-icon>
              See your tasks
              ${pendingTaskCount > 0 ? `<span class="welcome-action-badge">${pendingTaskCount}</span>` : ''}
            </button>
          </div>

          <div class="welcome-input-wrapper">
            <input id="welcomeFileInput" type="file" style="display: none;" multiple />
            <input
              type="text"
              class="welcome-input"
              placeholder="Ask me anything..."
              autofocus
            />
            <button id="btnWelcomeUpload" class="welcome-icon-btn" type="button" aria-label="Upload file" title="Upload file">
              <iconify-icon icon="lucide:paperclip"></iconify-icon>
            </button>
            <button id="btnWelcomeVoice" class="welcome-icon-btn" type="button" aria-label="Voice input" title="Voice input">
              <iconify-icon icon="lucide:mic"></iconify-icon>
            </button>
            <button class="btn btn-primary welcome-send">Send</button>
          </div>

          <div class="welcome-suggestions">
            ${suggestedPrompts.map(prompt => `
              <button class="welcome-suggestion">${prompt}</button>
            `).join('')}
          </div>

          <div class="welcome-divider"></div>

          ${taskSummaryHTML}
        </div>
      </div>
    `;

    attachWelcomeListeners();
    return;
  }

  if (mode === "chats") {
    // Check if no chat is selected - show default state
    if (!activeChatId) {
      centerBody.innerHTML = `
        <div class="default-state">
          <div class="default-state-content">
            <iconify-icon icon="lucide:message-square" class="default-state-icon"></iconify-icon>
            <h2 class="default-state-title">Your Chats</h2>
            <p class="default-state-subtitle">Select a conversation from the sidebar, or start a new one</p>
          </div>
        </div>
      `;

      return;
    }

    // New chat UI with date separators, avatars, and action buttons
    const thread = document.createElement("div");
    thread.className = "thread";

    thread.innerHTML = `
      <p class="chat-date-separator">Today</p>
      
      <div class="chat-message-user">
        <!-- <div class="chat-avatar-wrapper">
          <img src="https://placehold.co/46x47" alt="" class="chat-avatar" />
        </div> -->
        <div class="chat-bubble">
          <p>Perform an assessment of my data feeds</p>
        </div>
      </div>

      <div class="chat-message-bot">
        <div class="chat-content">
          <div class="action-indicator action-complete">
            <iconify-icon icon="lucide:database" class="action-icon"></iconify-icon>
            <span class="action-text">Checking the status of your data feeds</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>
          <p>Here is an assessment of your current data feeds for ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL (DSH100307):</p>
          <ul>
            <li>E-Prescription Feed: 2,367 records, most recent received on 2026-01-17. No delays detected.</li>
            <li>Encounter Feed: 1,622 records, most recent received on 2026-01-17. No delays detected.</li>
            <li>Locations Feed: 4 records, most recent received on 2025-11-29. No delays detected.</li>
            <li>Prescribers Feed: 1,975 records, most recent received on 2026-01-16. No delays detected.</li>
            <li>Payor Feed: 644 records, most recent received on 2023-12-08. No delays detected.</li>
          </ul>
          <p>Key observation:</p>
          <ul>
            <li>All feeds except Payor have recent activity in January 2026, with no delays reported.</li>
            <li>Your Payor feed last received data on 2023-12-08. If new payor information is expected, you may need to investigate this feed further.</li>
          </ul>
          <p>Would you like a more detailed analysis (e.g., claim alignment or feed delays by pharmacy), or should I assist you with troubleshooting the Payor feed?</p>
        </div>
      </div>

      <div class="chat-actions">
        <div>
          <small><span><img width="18" height="18" src="https://placehold.co/16x16" alt="" /></span></small>
          <small><img src="https://placehold.co/18x18" alt="" /></small>
          <small><img src="https://placehold.co/18x18" alt="" /></small>
        </div>
        <div></div>
      </div>

      <div class="chat-message-user">
        <!-- <div class="chat-avatar-wrapper">
          <img src="https://placehold.co/46x47" alt="" class="chat-avatar" />
        </div> -->
        <div class="chat-bubble">
          <p>Analyze my claims fallout reasons from the previous week</p>
        </div>
      </div>

      <div class="chat-message-bot">
        <div class="chat-content">
          <div class="action-indicator action-complete">
            <iconify-icon icon="lucide:bar-chart-3" class="action-icon"></iconify-icon>
            <span class="action-text">Analyzing claim fallout</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>
          <p>Here's a detailed analysis of your claims fallout from the previous week (2026-01-10 to 2026-01-17) for ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL:</p>
          <p><strong>Capturable Claims</strong></p>
          <ul>
            <li>Total: 771 claims | Potential 340B Savings: $53,621.76
              <ul>
                <li>Visit not Found: 303 claims | $32,826.63 savings</li>
                <li>E-Prescription Record Not Found: 292 claims | $16,272.24 savings</li>
                <li>Patient Cannot be Determined: 137 claims | $2,998.80 savings</li>
                <li>Provider Not Eligible: 35 claims | $1,329.18 savings</li>
              </ul>
            </li>
            <li>Multiple Fallout Reasons (4 claims): $194.91 savings</li>
          </ul>
          <p><strong>Non-Capturable Claims</strong></p>
          <ul>
            <li>Total: 287 claims | Potential 340B Savings: $49,420.65
              <ul>
                <li>Medicaid Exclusion: 224 claims | $34,802.53</li>
                <li>Duplicate Paid With DOS: 37 claims | $10,895.97</li>
                <li>Reversal With No Paid Claim: 22 claims | $3,743.86</li>
                <li>Others (mix of system config issues and non-profit): very low/zero impact</li>
              </ul>
            </li>
          </ul>
          <p><strong>Key Takeaways</strong></p>
          <ul>
            <li>Most fallout is due to missing visit or e-prescription records. These should be prioritized for investigation and resolution with your clinical and IT teams.</li>
            <li>High savings remain unrealized due to Medicaid exclusion and duplicate billing issues.</li>
            <li>Only a handful of claims have complex multi-factor fallout (visit + eRx, etc.).</li>
          </ul>
          <p>Would you like help troubleshooting specific fallout reasons or recommendations on resolution strategies for top issues? I can also provide a list of impacted high-dollar claims for targeted follow-up if needed. Let me know how you'd like to proceed!</p>
        </div>
      </div>

      <div class="chat-actions">
        <div>
          <small><span><img width="18" height="18" src="https://placehold.co/16x16" alt="" /></span></small>
          <small><img src="https://placehold.co/18x18" alt="" /></small>
          <small><img src="https://placehold.co/18x18" alt="" /></small>
        </div>
        <div></div>
      </div>

      <div class="chat-message-user">
        <!-- <div class="chat-avatar-wrapper">
          <img src="https://placehold.co/46x47" alt="" class="chat-avatar" />
        </div> -->
        <div class="chat-bubble">
          <p>Show me a table of the top 10 claims by 340 savings with the fallout reason of "Visit Not Found"</p>
        </div>
      </div>

      <div class="chat-message-bot">
        <div class="chat-content">
          <p>Here are the top 10 claims from the previous week with the fallout reason "Visit Not Found," ordered by 340B savings:</p>
          <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Claim ID</th>
                <th>Date Prescribed</th>
                <th>Date of Service</th>
                <th>Rx Number</th>
                <th>Drug Name</th>
                <th>NDC</th>
                <th>Quantity</th>
                <th>Prescriber Name</th>
                <th>Pharmacy Name</th>
                <th>340B Savings</th>
                <th>Fallout Reason</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>20116168952</td>
                <td>2026-01-16</td>
                <td>2026-01-16</td>
                <td>000006288942</td>
                <td>XELJANZ XR 11 MG TABLET</td>
                <td>00069050130</td>
                <td>30.0</td>
                <td>SHANTHI DHADUVAI</td>
                <td>Ascension Rx 1402 (1402)</td>
                <td>$5,903.22</td>
                <td>Visit not Found</td>
              </tr>
              <tr>
                <td>50007605265</td>
                <td>2025-09-18</td>
                <td>2026-01-12</td>
                <td>000484028283</td>
                <td>HUMIRA(CF) PEN 40 MG/0.4ML</td>
                <td>00074055402</td>
                <td>2.0</td>
                <td>ABDI ABBASSI</td>
                <td>OptumRX-Overland Park, KS</td>
                <td>$4,458.32</td>
                <td>Visit not Found</td>
              </tr>
              <tr>
                <td>50007566167</td>
                <td>2025-11-21</td>
                <td>2026-01-12</td>
                <td>000491481276</td>
                <td>OTEZLA 30 MG TABLET</td>
                <td>55513013760</td>
                <td>60.0</td>
                <td>JEAN MCCLINTOCK</td>
                <td>Optum 706-Long Island, NY</td>
                <td>$3,519.22</td>
                <td>Visit not Found</td>
              </tr>
              <tr>
                <td>20113426943</td>
                <td>2026-01-08</td>
                <td>2026-01-12</td>
                <td>000001797096</td>
                <td>MOUNJARO 15 MG/0.5 ML PEN</td>
                <td>00002145780</td>
                <td>6.0</td>
                <td>AINO MUELLER</td>
                <td>Ascension Rx 1001 (1001)</td>
                <td>$3,001.32</td>
                <td>Visit not Found</td>
              </tr>
              <tr>
                <td>20115360775</td>
                <td>2026-01-15</td>
                <td>2026-01-15</td>
                <td>000001799626</td>
                <td>JARDIANCE 10 MG TABLET</td>
                <td>00597015290</td>
                <td>90.0</td>
                <td>MUHAMMAD SALAHUDDIN</td>
                <td>Ascension Rx 1001 (1001)</td>
                <td>$946.24</td>
                <td>Visit not Found</td>
              </tr>
              <tr>
                <td>20113901766</td>
                <td>2026-01-12</td>
                <td>2026-01-12</td>
                <td>000001797465</td>
                <td>ELIQUIS 5 MG TABLET</td>
                <td>00003089421</td>
                <td>180.0</td>
                <td>MARY YODER</td>
                <td>Ascension Rx 1001 (1001)</td>
                <td>$931.95</td>
                <td>Visit not Found</td>
              </tr>
              <tr>
                <td>20115441648</td>
                <td>2026-01-15</td>
                <td>2026-01-15</td>
                <td>000001800267</td>
                <td>ELIQUIS 2.5 MG TABLET</td>
                <td>00003089321</td>
                <td>180.0</td>
                <td>TEJAS KARAWADIA</td>
                <td>Ascension Rx 1001 (1001)</td>
                <td>$931.95</td>
                <td>Visit not Found</td>
              </tr>
              <tr>
                <td>20113474030</td>
                <td>2025-07-10</td>
                <td>2026-01-12</td>
                <td>000001688484</td>
                <td>LINZESS 290 MCG CAPSULE</td>
                <td>00456120230</td>
                <td>90.0</td>
                <td>ARNOLD FONG</td>
                <td>Ascension Rx 1001 (1001)</td>
                <td>$761.69</td>
                <td>Visit not Found</td>
              </tr>
              <tr>
                <td>20115552526</td>
                <td>2025-12-10</td>
                <td>2026-01-15</td>
                <td>000001780168</td>
                <td>REPATHA 140 MG/ML SURECLICK</td>
                <td>72511039302</td>
                <td>2.0</td>
                <td>LUCIEN ABBOUD</td>
                <td>Ascension Rx 1001 (1001)</td>
                <td>$570.30</td>
                <td>Visit not Found</td>
              </tr>
              <tr>
                <td>20112850343</td>
                <td>2025-04-22</td>
                <td>2026-01-10</td>
                <td>000006280673</td>
                <td>REPATHA 140 MG/ML SURECLICK</td>
                <td>72511039302</td>
                <td>2.0</td>
                <td>WADDAH SALMAN</td>
                <td>Ascension Rx 1402 (1402)</td>
                <td>$416.15</td>
                <td>Visit not Found</td>
              </tr>
            </tbody>
          </table>
          </div>
          <p>If you need more details on a specific claim or actions to resolve "Visit Not Found," let me know!</p>
        </div>
      </div>

      <div class="chat-actions">
        <div>
          <small><span><img width="18" height="18" src="https://placehold.co/16x16" alt="" /></span></small>
          <small><img src="https://placehold.co/18x18" alt="" /></small>
          <small><img src="https://placehold.co/18x18" alt="" /></small>
        </div>
        <div></div>
      </div>
    `;

    centerBody.appendChild(thread);
    return;
  }

  // TASK mode center view - use same chat structure as Chat mode with back-and-forth conversation
  const task = findTaskById(activeTaskId);

  // Check if no task is selected - show default state with stats
  if (!task) {
    const newCount = countTasksByStatus("new");
    const inProgressCount = countTasksByStatus("in-progress");
    const completedCount = countTasksByStatus("completed");

    centerBody.innerHTML = `
      <div class="default-state">
        <div class="default-state-content">
          <iconify-icon icon="lucide:list-checks" class="default-state-icon"></iconify-icon>
          <h2 class="default-state-title">Your Tasks</h2>

          <div class="default-state-stats">
            <div class="stat-card stat-card-new">
              <span class="stat-count">${newCount}</span>
              <span class="stat-label">New</span>
            </div>
            <div class="stat-card stat-card-progress">
              <span class="stat-count">${inProgressCount}</span>
              <span class="stat-label">In Progress</span>
            </div>
            <div class="stat-card stat-card-completed">
              <span class="stat-count">${completedCount}</span>
              <span class="stat-label">Completed</span>
            </div>
          </div>

          <p class="default-state-subtitle">Select a task from the sidebar to view details and work with Kareem</p>
        </div>
      </div>
    `;
    return;
  }

  const thread = document.createElement("div");
  thread.className = "thread";

  // Special rendering for specific tasks
  if (task.id === "cp-n1") {
    thread.innerHTML = `
      <p class="chat-date-separator">Today</p>

      <div class="chat-message-bot">
        <div class="chat-content">
          <div class="action-indicator action-complete">
            <iconify-icon icon="lucide:database" class="action-icon"></iconify-icon>
            <span class="action-text">Checking the status of your data feeds...</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>
          
          <h2>Encounter/ERx Data Feed Assessment</h2>
          
          <h3>E-Prescription Feed (last 7 days)</h3>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Number of Files</th>
                  <th>Total Records</th>
                  <th>Failed Records</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2026-01-13</td>
                  <td>4</td>
                  <td>3,819</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-14</td>
                  <td>4</td>
                  <td>5,010</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-15</td>
                  <td>3</td>
                  <td>1,456</td>
                  <td><strong>350</strong></td>
                </tr>
                <tr>
                  <td>2026-01-16</td>
                  <td>2</td>
                  <td>1,182</td>
                  <td><strong>1,182</strong></td>
                </tr>
                <tr>
                  <td>2026-01-17</td>
                  <td>4</td>
                  <td>5,041</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-18</td>
                  <td>4</td>
                  <td>1,877</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-19</td>
                  <td>4</td>
                  <td>663</td>
                  <td>0</td>
                </tr>
              </tbody>
            </table>
          </div>

          <hr style="margin: 20px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h3>Encounter Feed (last 7 days)</h3>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Number of Files</th>
                  <th>Total Records</th>
                  <th>Failed Records</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2026-01-13</td>
                  <td>3</td>
                  <td>1,165</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-14</td>
                  <td>3</td>
                  <td>2,181</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-15</td>
                  <td>3</td>
                  <td>2,451</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-16</td>
                  <td>3</td>
                  <td>1,466</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-17</td>
                  <td>3</td>
                  <td>2,203</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-18</td>
                  <td>3</td>
                  <td>1,042</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>2026-01-19</td>
                  <td>2</td>
                  <td>238</td>
                  <td>0</td>
                </tr>
              </tbody>
            </table>
          </div>

          <hr style="margin: 20px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h3>Potential Issues NOT Consistent With Historical Patterns</h3>
          <ul>
            <li><strong>E-Prescription feed failure:</strong> January 16 saw a complete process failure, and all received files failed to process.</li>
            <li><strong>Partial failure:</strong> January 15 showed significant partial failure, unlike any other date in the past month.</li>
          </ul>

          <div class="action-indicator action-complete" style="margin-top: 20px;">
            <iconify-icon icon="lucide:list-checks" class="action-icon"></iconify-icon>
            <span class="action-text">Updating your list of steps...</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>

          <p style="margin-top: 12px;">
            Here's what I recommend doing next:
          </p>
          <ul>
            <li><strong>Contact upstream feed source</strong> to confirm what was sent and identify any format or transmission issues.</li>
            <li><strong>Request file resubmission</strong> for the impacted dates (January 15–16) with corrected data.</li>
            <li><strong>Monitor post-resolution processing</strong> to verify that resubmitted files process successfully and volumes return to normal.</li>
          </ul>
          <p>
            If you'd like, I can also draft an email to your IT or interface team summarizing these findings and the requested actions.
          </p>
        </div>
      </div>
    `;
  } else if (task.id === "cp-ip1") {
    // Order Sent Stalled task
    thread.innerHTML = `
      <p class="chat-date-separator">Today</p>

      <div class="chat-message-bot">
        <div class="chat-content">
          <div class="action-indicator action-complete">
            <iconify-icon icon="lucide:package" class="action-icon"></iconify-icon>
            <span class="action-text">Retrieving purchase orders...</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>
          
          <p>Here is a table showing all current orders in "Order Sent" status for Ascension Health-Florida (ASC_FL), including their covered entities, pharmacies, PO IDs, number of items (packages), total cost, and how many days they've been in Order Sent status. Orders pending longer than 2 days are flagged for further review.</p>
          
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Covered Entity</th>
                  <th>Pharmacy</th>
                  <th>PO ID</th>
                  <th>Packages</th>
                  <th>Total Cost</th>
                  <th>Days in Order Sent Status</th>
                  <th>Issue Flag</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL</td>
                  <td>Ascension Rx 1403 - Riverside</td>
                  <td>11958</td>
                  <td>28</td>
                  <td>$1,544.85</td>
                  <td>3</td>
                  <td>⚠️ Over 2 days</td>
                </tr>
                <tr>
                  <td>ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL</td>
                  <td>Ascension Rx 1403 - Riverside</td>
                  <td>11959</td>
                  <td>2</td>
                  <td>$9.74</td>
                  <td>3</td>
                  <td>⚠️ Over 2 days</td>
                </tr>
                <tr>
                  <td>ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL</td>
                  <td>Ascension Rx 1402</td>
                  <td>11960</td>
                  <td>21</td>
                  <td>$417.91</td>
                  <td>3</td>
                  <td>⚠️ Over 2 days</td>
                </tr>
                <tr>
                  <td>ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL</td>
                  <td>Ascension Rx 1402</td>
                  <td>11961</td>
                  <td>12</td>
                  <td>$82.60</td>
                  <td>3</td>
                  <td>⚠️ Over 2 days</td>
                </tr>
                <tr>
                  <td>ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL</td>
                  <td>Ascension Rx 1403 - Riverside</td>
                  <td>11962</td>
                  <td>116</td>
                  <td>$21,981.82</td>
                  <td>3</td>
                  <td>⚠️ Over 2 days</td>
                </tr>
                <tr>
                  <td>ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL</td>
                  <td>Ascension Rx 1403 - Riverside</td>
                  <td>11963</td>
                  <td>25</td>
                  <td>$1,302.40</td>
                  <td>3</td>
                  <td>⚠️ Over 2 days</td>
                </tr>
                <tr>
                  <td>ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL</td>
                  <td>Ascension Rx 1402</td>
                  <td>11964</td>
                  <td>1</td>
                  <td>$1,315.29</td>
                  <td>3</td>
                  <td>⚠️ Over 2 days</td>
                </tr>
                <tr>
                  <td>ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL</td>
                  <td>Ascension Rx 1403 - Riverside</td>
                  <td>11942</td>
                  <td>1</td>
                  <td>$7.65</td>
                  <td>5</td>
                  <td>⚠️ Over 2 days</td>
                </tr>
                <tr>
                  <td>ASCENSION ST. VINCENTS SOUTHSIDE HOSPITAL</td>
                  <td>Ascension Rx 1403 - Riverside</td>
                  <td>11946</td>
                  <td>14</td>
                  <td>$230.46</td>
                  <td>5</td>
                  <td>⚠️ Over 2 days</td>
                </tr>
              </tbody>
            </table>
          </div>

          <hr style="margin: 20px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <div class="action-indicator action-complete" style="margin-top: 20px;">
            <iconify-icon icon="lucide:search" class="action-icon"></iconify-icon>
            <span class="action-text">Retrieving purchase order details...</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>

          <p>Here is your review of recent "Order Sent" purchase orders, including which NDCs were attempted and whether they were <strong>subsequently reordered successfully</strong>:</p>

          <h3>Next Step: Reorder Check</h3>
          <p>I will now search your purchase order history to check if the NDCs above were reordered after these "Order Sent" POs, to determine if any of these failed orders were successfully reordered.</p>

          <h4>1. PO #11958 ("Order Sent", Non-340B, 2026-01-16, Ascension Rx 1403)</h4>
          <ul>
            <li><strong>NDCs Ordered:</strong> Multiple (Oxycodone, Methylphenidate, etc.)</li>
            <li><strong>Reorder Status:</strong> Yes, subsequent orders (PO #12004, #12010, #12011, etc. from 2026-01-17) show large quantities billed — many NDCs/packages have since processed.
              <ul>
                <li>Example: 107 packages billed in PO #12004, consistent with retrying failed items.</li>
              </ul>
            </li>
          </ul>

          <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h4>2. PO #11959 ("Order Sent", 340B, 2026-01-16, Ascension Rx 1403)</h4>
          <ul>
            <li><strong>NDC Ordered:</strong> HYDROCODONE-ACETAMIN 10-325 MG</li>
            <li><strong>Reorder Status:</strong> Yes, PO #12003 (2026-01-17) billed 6 packages (all indicated as processed).</li>
          </ul>

          <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h4>3. PO #11960 ("Order Sent", Non-340B, 2026-01-16, Ascension Rx 1402)</h4>
          <ul>
            <li><strong>NDCs Ordered:</strong> (Dexmethylphenidate, Methyphenidate, Hydrocodone, Oxycodone, etc.)</li>
            <li><strong>Reorder Status:</strong> Yes, PO #12006, #12008 (2026-01-17) billed up to 64 packages, confirming large batch processing after initial stall.</li>
          </ul>

          <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h4>4. PO #11961 ("Order Sent", 340B, 2026-01-16, Ascension Rx 1402)</h4>
          <ul>
            <li><strong>NDCs Ordered:</strong> (Dexmethylphenidate, Hydrocodone, Oxycodone, etc.)</li>
            <li><strong>Reorder Status:</strong> Yes, PO #12005, #12007 (2026-01-17) reflect successful subsequent orders for similar NDCs.</li>
          </ul>

          <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h4>5. PO #11962 ("Order Sent", Non-340B, 2026-01-16, Ascension Rx 1403)</h4>
          <ul>
            <li><strong>NDCs Ordered:</strong> Large batch, various brands/quantities.</li>
            <li><strong>Reorder Status:</strong> Yes, PO #12004 and several other orders on 2026-01-17 show processed ("Order Billed") with very large numbers — nearly all attempted NDCs have since been billed, suggesting reordering worked.</li>
          </ul>

          <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h4>6. PO #11963 ("Order Sent", 340B, 2026-01-16, Ascension Rx 1403)</h4>
          <ul>
            <li><strong>NDCs Ordered:</strong> Multiple, several generics and brands.</li>
            <li><strong>Reorder Status:</strong> Yes, PO #12003, #12009, #11944 (and others) on subsequent dates tailored to the same location show successful billing and replenishment, indicating follow-up orders for those drugs.</li>
          </ul>

          <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h4>7. PO #11964 ("Order Sent", Non-340B, 2026-01-16, Ascension Rx 1402)</h4>
          <ul>
            <li><strong>NDC Ordered:</strong> WEGOVY 1.5 MG TABLET</li>
            <li><strong>Reorder Status:</strong> Yes, showed up billed in #12006 (19 packages), confirming order processed.</li>
          </ul>

          <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h4>8. PO #11942 ("Order Sent", 340B, 2026-01-14, Ascension Rx 1403)</h4>
          <ul>
            <li><strong>NDC Ordered:</strong> DEXTROAMP-AMPHETAMIN 10 MG TAB</li>
            <li><strong>Reorder Status:</strong> Yes, billed with PO #11944 (74 packages processed on 2026-01-14).</li>
          </ul>

          <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--pf-border);" />

          <h4>9. PO #11946 ("Order Sent", Non-340B, 2026-01-14, Ascension Rx 1403)</h4>
          <ul>
            <li><strong>NDCs Ordered:</strong> FLUOXETINE, KLOR-CON, etc.</li>
            <li><strong>Reorder Status:</strong> Yes, PO #11943, #11945 — large quantities billed, confirming successful reorder.</li>
          </ul>

          <h3>Summary</h3>
          <ul>
            <li><strong>All NDCs and items in stuck "Order Sent" POs from 2026-01-14 through 2026-01-16 have been successfully reordered and processed in later POs.</strong> This is visible both by the high package counts and billed status for identical NDCs across subsequent orders.</li>
          </ul>

          <div class="action-indicator action-complete" style="margin-top: 20px;">
            <iconify-icon icon="lucide:list-checks" class="action-icon"></iconify-icon>
            <span class="action-text">Updating your list of steps...</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>

          <p style="margin-top: 20px;"><strong>Here's what I recommend doing next:</strong></p>
          <p>I've identified 9 purchase orders that have been stuck in "Order Sent" status for 3-5 days. All items from these orders have already been successfully reordered and processed in subsequent purchase orders, so these stalled POs should be cancelled to prevent duplicate replenishment and ensure 340B accumulations continue properly.</p>
          <p>The steps I've outlined will help you cancel these pending orders. Would you like me to draft a summary email to your operations team with the details of these orders?</p>
        </div>
      </div>
    `;
  } else if (task.id === "pbm-ip1") {
    // Amazon Pharmacy 340B Network Onboarding task
    thread.innerHTML = `
      <p class="chat-date-separator">Today</p>

      <div class="chat-message-bot">
        <div class="chat-content">
          <div class="action-indicator action-complete">
            <iconify-icon icon="lucide:shield-check" class="action-icon"></iconify-icon>
            <span class="action-text">Reviewing PBM claims for high-cost out-of-network fills...</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>
          
          <h2>High-dollar claims at a non-network pharmacy</h2>
          
          <p>Kareem noticed several high-dollar pharmacy claims were filled at <strong>Amazon Pharmacy</strong>, which is <strong>not currently in your 340B contract pharmacy network</strong>.</p>
          
          <h3>Why this matters</h3>
          <ul>
            <li>When a pharmacy is not in your 340B contract pharmacy network (and not registered/active for your covered entity), those fills generally can't be processed as 340B contract pharmacy claims—so you may be missing 340B savings on high-cost prescriptions.</li>
          </ul>
          
          <h3>What I checked (already completed)</h3>
          <ul>
            <li>Verified the dispensing pharmacy on the highest-cost claims is <strong>Amazon Pharmacy</strong>.</li>
            <li>Cross-checked your current contract pharmacy roster and did not find Amazon Pharmacy listed for this covered entity.</li>
          </ul>
          
          <h3>Next step (recommended)</h3>
          <p>Consider adding Amazon Pharmacy to your 340B network by executing a <strong>340B Pharmacy Services Agreement (contract pharmacy agreement)</strong> so this dispensing channel can be incorporated into your contract pharmacy strategy.</p>

          <div class="action-indicator action-complete" style="margin-top: 20px;">
            <iconify-icon icon="lucide:list-checks" class="action-icon"></iconify-icon>
            <span class="action-text">Updating your list of steps...</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>

          <p style="margin-top: 12px;">
            Here's what I recommend doing next:
          </p>
          <ul>
            <li><strong>Quantify opportunity + decide scope</strong> — Estimate recoverable savings (by drug/NDC, payor mix, claim volume); decide if this is mail-order only or includes specialty channel.</li>
            <li><strong>Collect onboarding identifiers and contacts</strong> — Gather pharmacy NPI/NCPDP/NABP/DEA, remittance identifiers, contracting contact, and preferred claim routing method.</li>
            <li><strong>Draft and execute a 340B Pharmacy Services Agreement (contract pharmacy agreement)</strong> — Define dispensing fees, data exchange, audit rights, replenishment model, compliance responsibilities, effective dates.</li>
          </ul>
          <p>
            I've generated a summary of the high-dollar claims and an opportunity analysis to help guide your decision. Would you like me to draft a template agreement or help you identify the key stakeholders to involve in the contracting process?
          </p>
        </div>
      </div>
    `;
  } else if (task.id === "pbm-ip2") {
    // Formulary Change Opportunity task
    thread.innerHTML = `
      <p class="chat-date-separator">Today</p>

      <div class="chat-message-bot">
        <div class="chat-content">
          <div class="action-indicator action-complete">
            <iconify-icon icon="lucide:shield-check" class="action-icon"></iconify-icon>
            <span class="action-text">Analyzing high-cost drug utilization and formulary alternatives...</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>
          
          <h2>Formulary change opportunity: High-cost specialty drugs</h2>
          
          <p>Kareem noticed usage and dispenses of high-dollar drugs costing your plan approximately <strong>$30,000 per fill</strong>. I've identified several specialty medications with significant cost that may have lower-cost alternative products available.</p>
          
          <h3>Why this matters</h3>
          <ul>
            <li>High-cost specialty drugs represent a substantial portion of pharmacy benefit spend, and formulary optimization can deliver significant cost savings without compromising patient care.</li>
            <li>Biosimilars, generics, and therapeutic alternatives may offer comparable clinical outcomes at substantially lower plan costs.</li>
          </ul>
          
          <h3>What I found (already completed)</h3>
          <ul>
            <li>Identified <strong>3 specialty drugs</strong> with average cost per fill of $30,000 or higher: Stelara (ustekinumab), Enbrel (etanercept), and Humira (adalimumab).</li>
            <li>Analyzed utilization patterns: These drugs account for <strong>$2.4M in annual plan spend</strong> across 80 member fills.</li>
            <li>Researched available alternatives: Found biosimilar options with <strong>60-80% lower list prices</strong> and comparable clinical profiles.</li>
          </ul>
          
          <h3>Key findings</h3>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Current Drug</th>
                  <th>Cost per Fill</th>
                  <th>Annual Fills</th>
                  <th>Alternative Product</th>
                  <th>Alternative Cost</th>
                  <th>Potential Savings</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Stelara (ustekinumab)</td>
                  <td>$30,450</td>
                  <td>24</td>
                  <td>Pyzchiva / Yesintek (biosimilars)</td>
                  <td>$6,100</td>
                  <td>$584,400</td>
                </tr>
                <tr>
                  <td>Enbrel (etanercept)</td>
                  <td>$31,200</td>
                  <td>18</td>
                  <td>Erelzi / Eticovo (biosimilars)</td>
                  <td>$7,800</td>
                  <td>$421,200</td>
                </tr>
                <tr>
                  <td>Humira (adalimumab)</td>
                  <td>$29,800</td>
                  <td>38</td>
                  <td>Cyltezo / Hyrimoz (biosimilars)</td>
                  <td>$5,960</td>
                  <td>$905,920</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <p><strong>Total potential annual savings: $1.91M</strong> (80% reduction in specialty drug spend for these products)</p>

          <h3>Next step (recommended)</h3>
          <p>Consider reviewing these alternative products with your Pharmacy & Therapeutics (P&T) committee to evaluate clinical appropriateness and develop a formulary change strategy that balances cost savings with patient care quality.</p>

          <div class="action-indicator action-complete" style="margin-top: 20px;">
            <iconify-icon icon="lucide:list-checks" class="action-icon"></iconify-icon>
            <span class="action-text">Updating your list of steps...</span>
            <iconify-icon icon="lucide:chevron-down" class="action-chevron"></iconify-icon>
          </div>

          <p style="margin-top: 12px;">
            Here's what I recommend doing next:
          </p>
          <ul>
            <li><strong>Compare clinical efficacy and safety profiles</strong> — Review clinical evidence, FDA approvals, and safety data for alternatives vs. current high-cost drugs to ensure therapeutic equivalence.</li>
            <li><strong>Quantify potential cost savings opportunity</strong> — Calculate projected annual savings if members transition to lower-cost alternatives, accounting for utilization patterns and potential member impact.</li>
            <li><strong>Review findings with Pharmacy & Therapeutics (P&T) committee</strong> — Present analysis and recommendations for formulary changes or utilization management strategies.</li>
            <li><strong>Recommend formulary changes or utilization management</strong> — Propose specific formulary tier changes, prior authorization requirements, or step therapy protocols to guide member transitions.</li>
          </ul>
          <p>
            I've generated detailed utilization analysis, alternative product comparisons, and cost savings projections. Would you like me to prepare a presentation for your P&T committee or help identify the clinical stakeholders who should review these recommendations?
          </p>
        </div>
      </div>
    `;
  } else {
    // Default rendering for other tasks
    thread.innerHTML = `
      <p class="chat-date-separator">Today</p>

      <div class="chat-message-bot">
        <div class="chat-content">
          <p><strong>${task.title}</strong><br/>
          I generated steps to complete this task. You can confirm decisions as we go.</p>
        </div>
      </div>

      <div class="chat-message-user">
        <!-- <div class="chat-avatar-wrapper">
          <img src="https://placehold.co/46x47" alt="" class="chat-avatar" />
        </div> -->
        <div class="chat-bubble">
          <p>Let's start with the highest-impact items first.</p>
        </div>
      </div>

      <div class="chat-message-bot">
        <div class="chat-content">
          <p>Sounds good. I'll prioritize the items that have the most significant impact on your program. Let me begin by reviewing the flagged claims.</p>
        </div>
      </div>
    `;
  }

  centerBody.appendChild(thread);
}

function renderRightPanel() {
  // Update body class for right sidebar visibility
  body.classList.toggle("has-task-selected", mode === "tasks" && activeTaskId !== null);

  // In chats mode, the right panel is visually hidden via CSS.
  if (mode !== "tasks") return;

  const task = findTaskById(activeTaskId);

  if (!task) {
    stepsList.innerHTML = '<p class="muted small">Select a task to view steps.</p>';
    filesList.innerHTML = '';
    return;
  }

  // Steps
  stepsList.innerHTML = "";
  task.steps.forEach((s) => {
    const row = document.createElement("div");
    row.className = "step";
    if (s.done) row.classList.add("is-done");

    row.innerHTML = `
      <div class="step-check"><span>${s.done ? "✓" : ""}</span></div>
      <div>
        <div class="step-text">${s.text}</div>
        <div class="step-meta">${s.meta}</div>
      </div>
    `;

    // Prototype: toggle step done on click
    row.addEventListener("click", () => {
      s.done = !s.done;
      renderRightPanel();
    });

    stepsList.appendChild(row);
  });

  // Files
  filesList.innerHTML = "";
  task.files.forEach((f) => {
    const row = document.createElement("div");
    row.className = "file-row";
    row.innerHTML = `
      <div>
        <div class="file-name">${f.name}</div>
        <div class="file-type">${f.type}</div>
      </div>
      <div class="badge">Open</div>
    `;
    filesList.appendChild(row);
  });
}

function addNewItem() {
  if (mode === "chats") {
    const id = `c${chats.length + 1}`;
    chats.unshift({
      id,
      title: `New chat ${chats.length + 1}`,
      meta: "Just now",
    });
    activeChatId = id;
  } else {
    // Add new task to Contract Pharmacy > New by default
    const newTasks = tasks["contract-pharmacy"].statuses.new.tasks;
    const id = `cp-n${newTasks.length + 1}`;
    newTasks.unshift({
      id,
      title: `New task ${newTasks.length}`,
      meta: "New",
      steps: [
        { text: "Define the goal for this task", meta: "Kareem will propose steps once confirmed", done: false },
        { text: "Review supporting context", meta: "Covered entity + pharmacy + rules", done: false },
      ],
      files: [],
    });
    activeTaskId = id;
  }

  updateCenterHeader();
  renderLeftList();
  renderCenter();
  renderRightPanel();
  updateComposerVisibility();
}

function sendMessage() {
  const val = composerInput.value.trim();
  if (!val) return;

  // Prototype only: just clear input
  composerInput.value = "";

  // Optional: You can extend this to append message bubbles
  // but for now it's enough to confirm interactions.
}

function attachWelcomeListeners() {
  const welcomeInput = document.querySelector(".welcome-input");
  const welcomeSend = document.querySelector(".welcome-send");
  const welcomeSuggestions = document.querySelectorAll(".welcome-suggestion");
  const welcomeActions = document.querySelectorAll(".welcome-action");
  const welcomeFileInput = document.getElementById("welcomeFileInput");
  const welcomeUploadBtn = document.getElementById("btnWelcomeUpload");
  const welcomeVoiceBtn = document.getElementById("btnWelcomeVoice");

  // Handle file upload button click
  if (welcomeUploadBtn && welcomeFileInput) {
    welcomeUploadBtn.addEventListener("click", () => {
      welcomeFileInput.click();
    });
  }

  // Handle file selection
  if (welcomeFileInput) {
    welcomeFileInput.addEventListener("change", (e) => {
      const files = e.target.files;
      if (files.length > 0) {
        // Prototype: just log the files
        console.log("Files selected:", Array.from(files).map(f => f.name));
        // In a real implementation, you would handle file upload here
      }
    });
  }

  // Handle voice input button click
  if (welcomeVoiceBtn) {
    welcomeVoiceBtn.addEventListener("click", () => {
      // Prototype: just log the action
      console.log("Voice input clicked");
      // In a real implementation, you would start voice recognition here
    });
  }

  // Handle input submission
  function handleWelcomeSubmit() {
    const val = welcomeInput?.value.trim();
    if (!val) return;

    // Create new chat with user's message
    const id = `c${chats.length + 1}`;
    chats.unshift({
      id,
      title: val.length > 40 ? val.substring(0, 40) + "..." : val,
      meta: "Just now",
    });
    activeChatId = id;

    // Transition to Chats mode
    setMode("chats");
  }

  if (welcomeSend) {
    welcomeSend.addEventListener("click", handleWelcomeSubmit);
  }

  if (welcomeInput) {
    welcomeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleWelcomeSubmit();
      }
    });
  }

  // Handle suggested prompt clicks
  welcomeSuggestions.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (welcomeInput) {
        welcomeInput.value = btn.textContent;
        welcomeInput.focus();
      }
    });
  });

  // Handle action button clicks
  welcomeActions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;
      if (action === "chats") {
        activeChatId = null;  // Don't auto-select, show default state
        setMode("chats");
      } else if (action === "tasks") {
        activeTaskId = null;  // Don't auto-select, show default state
        setMode("tasks");
        updateComposerVisibility();
      }
    });
  });

  // Handle task preview card clicks
  const taskPreviewCards = document.querySelectorAll(".task-preview-card");
  taskPreviewCards.forEach((card) => {
    card.addEventListener("click", () => {
      const taskId = card.dataset.taskId;
      if (taskId) {
        activeTaskId = taskId;
        setMode("tasks");
        updateComposerVisibility();
      }
    });
  });

  // Carousel navigation functionality
  const carouselContainer = document.querySelector(".task-summary-preview");
  const prevBtn = document.querySelector(".carousel-nav-btn.prev");
  const nextBtn = document.querySelector(".carousel-nav-btn.next");

  if (carouselContainer && prevBtn && nextBtn) {
    // Function to update button states based on scroll position
    function updateCarouselButtons() {
      const { scrollLeft, scrollWidth, clientWidth } = carouselContainer;
      const isAtStart = scrollLeft <= 0;
      const isAtEnd = scrollLeft >= scrollWidth - clientWidth - 1; // -1 for rounding errors

      prevBtn.disabled = isAtStart;
      nextBtn.disabled = isAtEnd;
    }

    // Scroll event listener to update button states
    carouselContainer.addEventListener("scroll", updateCarouselButtons);

    // Previous button click handler
    prevBtn.addEventListener("click", () => {
      const cardWidth = 320; // Match CSS width
      const gap = 16; // Match CSS gap
      const scrollAmount = cardWidth + gap;
      carouselContainer.scrollBy({
        left: -scrollAmount,
        behavior: "smooth"
      });
    });

    // Next button click handler
    nextBtn.addEventListener("click", () => {
      const cardWidth = 320; // Match CSS width
      const gap = 16; // Match CSS gap
      const scrollAmount = cardWidth + gap;
      carouselContainer.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
      });
    });

    // Initialize button states
    updateCarouselButtons();

    // Update on resize (in case cards become visible/hidden)
    window.addEventListener("resize", updateCarouselButtons);
  }
}

btnChats.addEventListener("click", () => setMode("chats"));
btnTasks.addEventListener("click", () => setMode("tasks"));
btnNewItem.addEventListener("click", addNewItem);

// Composer file upload and voice input handlers
const composerFileInput = document.getElementById("composerFileInput");
const composerUploadBtn = document.getElementById("btnComposerUpload");
const composerVoiceBtn = document.getElementById("btnComposerVoice");

if (composerUploadBtn && composerFileInput) {
  composerUploadBtn.addEventListener("click", () => {
    composerFileInput.click();
  });
}

if (composerFileInput) {
  composerFileInput.addEventListener("change", (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      // Prototype: just log the files
      console.log("Files selected:", Array.from(files).map(f => f.name));
      // In a real implementation, you would handle file upload here
    }
  });
}

if (composerVoiceBtn) {
  composerVoiceBtn.addEventListener("click", () => {
    // Prototype: just log the action
    console.log("Voice input clicked");
    // In a real implementation, you would start voice recognition here
  });
}

btnSend.addEventListener("click", sendMessage);
composerInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Init
setMode("welcome");
