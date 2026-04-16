console.log("I am connected");

// senators array is declared in js/senators.js, loaded before this script.

// ============================================================
// NAV — Build filter buttons
// ============================================================
const nav = document.getElementById('filter-nav');

const filters = [
    { label: 'All Senators',  fn: () => true },
    { label: 'Democrats',     fn: s => s.party === 'D' },
    { label: 'Republicans',   fn: s => s.party === 'R' },
    { label: 'High Attendance', fn: s => s.missed_votes_pct < 2 },
    { label: 'Senior Members',  fn: s => s.state_rank === 'senior' },
];

let currentFilter = 0;

filters.forEach((filter, index) => {
    const btn = document.createElement('button');
    btn.textContent = filter.label;
    btn.classList.add('filter-btn');
    if (index === 0) btn.classList.add('active');

    btn.addEventListener('click', () => {
        // Update active state
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = index;

        // Render filtered cards
        renderCards(senators.filter(filter.fn));
    });

    nav.appendChild(btn);
});

// ============================================================
// PARTY HELPERS
// ============================================================
function partyName(code) {
    if (code === 'D') return 'Democrat';
    if (code === 'R') return 'Republican';
    return 'Independent';
}

function genderLabel(code) {
    return code === 'F' ? 'Female' : 'Male';
}

// ============================================================
// CARD BUILDER
// ============================================================
function createCard(senator) {
    const party = partyName(senator.party);
    const photoURL = `https://unitedstates.github.io/images/congress/225x275/${senator.id}.jpg`;

    const card = document.createElement('div');
    card.classList.add('senator-card', party);

    card.innerHTML = `
        <div class="card-photo-wrap">
            <img
                src="${photoURL}"
                alt="Photo of ${senator.first_name} ${senator.last_name}"
                loading="lazy"
                onerror="this.src='https://via.placeholder.com/225x275?text=No+Photo'"
            >
        </div>
        <div class="card-body">
            <h2 class="card-name">${senator.first_name} ${senator.last_name}</h2>

            <div class="card-meta-row">
                <span class="card-party ${party}">${party}</span>
                <span class="card-state">${senator.state}</span>
                <span class="card-rank">${senator.state_rank || ''}</span>
            </div>

            <div class="card-stat-row">
                <div class="card-stat">
                    <span class="stat-label">Party Vote %</span>
                    <span class="stat-value">${senator.votes_with_party_pct}%</span>
                </div>
                <div class="card-stat">
                    <span class="stat-label">Missed Votes</span>
                    <span class="stat-value">${senator.missed_votes_pct}%</span>
                </div>
                <div class="card-stat">
                    <span class="stat-label">Seniority</span>
                    <span class="stat-value">${senator.seniority} yrs</span>
                </div>
            </div>

            <p class="card-gender">${genderLabel(senator.gender)} &mdash; Born ${senator.date_of_birth}</p>
            <p class="card-office">${senator.office || 'Office N/A'}</p>
        </div>
    `;

    return card;
}

// ============================================================
// RENDER
// ============================================================
function renderCards(list) {
    const grid = document.getElementById('senator-grid');
    grid.innerHTML = '';

    if (list.length === 0) {
        grid.innerHTML = '<p style="color:var(--clr-muted);text-align:center;grid-column:1/-1;padding:3rem;">No senators match this filter.</p>';
        return;
    }

    list.forEach((senator, i) => {
        const card = createCard(senator);
        // Stagger animation
        card.style.animationDelay = `${i * 0.03}s`;
        grid.appendChild(card);
    });
}

// ============================================================
// INITIAL RENDER
// ============================================================
renderCards(senators);
