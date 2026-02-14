document.addEventListener('DOMContentLoaded', () => {

    // --- Typing Effekt ---
    // Text, der im 'typing-text' Element angezeigt werden soll
    const textToType = "Lösungen entwickeln. Ideen gestalten";
    const typingElement = document.getElementById('typing-text');
    let typeIndex = 0;

    // Funktion für den Tipp-Effekt
    function typeEffect() {
        if (typeIndex < textToType.length) {
            typingElement.innerHTML += textToType.charAt(typeIndex);
            typeIndex++;
            setTimeout(typeEffect, 100); // Geschwindigkeit des Tippens
        }
    }

    // Startet den Effekt nach einer kurzen Verzögerung
    setTimeout(typeEffect, 1000);


    // --- Interaktiver Zeitstrahl (Akkordeon) ---
    const timelineEntries = document.querySelectorAll('.timeline-entry');

    timelineEntries.forEach(entry => {
        entry.addEventListener('click', () => {
            // "active" Klasse umschalten (Details öffnen/schließen)
            entry.classList.toggle('active');

            // Optional: Andere Einträge schließen, wenn einer geöffnet wird
            // timelineEntries.forEach(otherEntry => {
            //     if (otherEntry !== entry) {
            //         otherEntry.classList.remove('active');
            //     }
            // });
        });
    });


    // --- GitHub Projekt Integration ---
    const githubUsernameInput = document.getElementById('github-username');
    const loadGithubBtn = document.getElementById('load-github');
    const repoContainer = document.getElementById('github-repos');

    // Funktion zum Abrufen der GitHub Repos
    async function fetchGitHubRepos() {
        const username = githubUsernameInput.value.trim();
        if (!username) return;

        repoContainer.innerHTML = '<div class="repo-placeholder">Lade Repositories... <i class="fas fa-spinner fa-spin"></i></div>';

        try {
            // Anfrage an die GitHub API
            const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);

            if (!response.ok) {
                if (response.status === 404) throw new Error('Benutzer nicht gefunden');
                throw new Error('Fehler beim Laden');
            }

            const repos = await response.json();

            // Leeren des Containers
            repoContainer.innerHTML = '';

            if (repos.length === 0) {
                repoContainer.innerHTML = '<div class="repo-placeholder">Keine öffentlichen Repositories gefunden.</div>';
                return;
            }

            // Erstellen der Repo-Karten
            repos.forEach(repo => {
                const repoCard = document.createElement('div');
                repoCard.className = 'repo-card';

                // Sprache Icon bestimmen (einfache Logik)
                let langIcon = 'code';
                if (repo.language) {
                    if (repo.language.includes('HTML')) langIcon = 'html5';
                    else if (repo.language.includes('CSS')) langIcon = 'css3';
                    else if (repo.language.includes('Java')) langIcon = 'java';
                    else if (repo.language.includes('Python')) langIcon = 'python';
                    else if (repo.language.includes('Script')) langIcon = 'js';
                }

                repoCard.innerHTML = `
                    <h4><i class="fab fa-${langIcon.toLowerCase()}"></i> ${repo.name}</h4>
                    <p style="color: #9ca3af; font-size: 0.9rem; margin-bottom: 15px;">
                        ${repo.description || 'Keine Beschreibung verfügbar.'}
                    </p>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 0.8rem; color: #2dd4bf;">
                            <i class="fas fa-star"></i> ${repo.stargazers_count}
                        </span>
                        <a href="${repo.html_url}" target="_blank" class="btn secondary" style="padding: 5px 15px; font-size: 0.8rem;">
                            Code <i class="fas fa-external-link-alt"></i>
                        </a>
                    </div>
                `;

                repoContainer.appendChild(repoCard);
            });

        } catch (error) {
            console.error(error);
            repoContainer.innerHTML = `<div class="repo-placeholder" style="color: #f87171;">Fehler: ${error.message}</div>`;
        }
    }

    // Event Listener für den Button und Enter-Taste
    loadGithubBtn.addEventListener('click', fetchGitHubRepos);
    githubUsernameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') fetchGitHubRepos();
    });

    // Automatisches Laden beim Start, wenn Username vorhanden
    if (githubUsernameInput.value) {
        fetchGitHubRepos();
    }
});
