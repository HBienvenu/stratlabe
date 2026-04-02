<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Réinitialisation du mot de passe</title>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Sora:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
            --bg: #f0f4ff;
            --card: #ffffff;
            --border: #e2e8f0;
            --text: #1e293b;
            --muted: #64748b;
            --blue: #3b5bdb;
            --blue-light: #dbe4ff;
            --blue-dark: #2f4ac0;
            --purple: #7048e8;
            --error: #dc2626;
            --info-bg: #eff6ff;
            --info-border: #bfdbfe;
            --info-text: #1e40af;
            --shadow: 0 20px 60px rgba(59,91,219,.10), 0 4px 16px rgba(0,0,0,.06);
        }

        body {
            font-family: 'DM Sans', sans-serif;
            background: var(--bg);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1.5rem;
            background-image:
                radial-gradient(ellipse 80% 60% at 20% 10%, rgba(59,91,219,.10) 0%, transparent 60%),
                radial-gradient(ellipse 60% 50% at 80% 90%, rgba(112,72,232,.08) 0%, transparent 60%);
        }

        .card {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 20px;
            padding: 2.5rem 2rem;
            width: 100%;
            max-width: 440px;
            box-shadow: var(--shadow);
            animation: fadeUp .5s cubic-bezier(.22,1,.36,1) both;
        }

        @keyframes fadeUp {
            from { opacity: 0; transform: translateY(24px); }
            to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Header ── */
        .header { text-align: center; margin-bottom: 2rem; }

        .logo {
            width: 72px;
            height: 72px;
            background: linear-gradient(135deg, var(--blue) 0%, var(--purple) 100%);
            border-radius: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.25rem;
            box-shadow: 0 8px 24px rgba(59,91,219,.30);
        }

        .logo svg { width: 34px; height: 34px; color: #fff; }

        .header h1 {
            font-family: 'Sora', sans-serif;
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--text);
            margin-bottom: .5rem;
            letter-spacing: -.02em;
        }

        .header p {
            font-size: .875rem;
            color: var(--muted);
            line-height: 1.6;
            max-width: 320px;
            margin: 0 auto;
        }

        /* ── Form ── */
        .form { display: flex; flex-direction: column; gap: 1.25rem; }

        label {
            display: block;
            font-size: .8125rem;
            font-weight: 600;
            color: var(--text);
            margin-bottom: .5rem;
            letter-spacing: .01em;
        }

        .input-wrap { position: relative; }

        .input-icon {
            position: absolute;
            inset-y: 0;
            left: .875rem;
            display: flex;
            align-items: center;
            pointer-events: none;
            color: #94a3b8;
        }

        .input-icon svg { width: 18px; height: 18px; }

        input[type="email"] {
            width: 100%;
            padding: .75rem 1rem .75rem 2.75rem;
            font-family: inherit;
            font-size: .9375rem;
            color: var(--text);
            background: #f8faff;
            border: 1.5px solid var(--border);
            border-radius: 10px;
            outline: none;
            transition: border-color .2s, box-shadow .2s, background .2s;
        }

        input[type="email"]::placeholder { color: #94a3b8; }

        input[type="email"]:focus {
            border-color: var(--blue);
            background: #fff;
            box-shadow: 0 0 0 4px rgba(59,91,219,.12);
        }

        /* Error state */
        .field-error {
            display: none;
            align-items: center;
            gap: .375rem;
            margin-top: .5rem;
            font-size: .8125rem;
            color: var(--error);
        }

        .field-error svg { width: 14px; height: 14px; flex-shrink: 0; }

        input.has-error {
            border-color: var(--error);
            background: #fff5f5;
        }

        input.has-error:focus {
            box-shadow: 0 0 0 4px rgba(220,38,38,.10);
        }

        /* ── Submit button ── */
        .btn-submit {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: .5rem;
            width: 100%;
            padding: .8125rem 1.25rem;
            font-family: inherit;
            font-size: .9375rem;
            font-weight: 600;
            color: #fff;
            background: linear-gradient(135deg, var(--blue) 0%, var(--purple) 100%);
            border: none;
            border-radius: 10px;
            cursor: pointer;
            box-shadow: 0 4px 16px rgba(59,91,219,.35);
            transition: transform .18s, box-shadow .18s, filter .18s;
        }

        .btn-submit:hover {
            transform: translateY(-1px);
            box-shadow: 0 8px 24px rgba(59,91,219,.40);
            filter: brightness(1.05);
        }

        .btn-submit:active { transform: translateY(0); box-shadow: 0 2px 8px rgba(59,91,219,.30); }

        .btn-submit svg { width: 18px; height: 18px; transition: transform .2s; flex-shrink: 0; }
        .btn-submit:hover svg { transform: translateX(3px); }

        /* ── Divider ── */
        .divider {
            display: flex;
            align-items: center;
            gap: .75rem;
            color: #94a3b8;
            font-size: .8125rem;
        }

        .divider::before, .divider::after {
            content: '';
            flex: 1;
            height: 1px;
            background: var(--border);
        }

        /* ── Back link ── */
        .btn-back {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: .5rem;
            width: 100%;
            padding: .75rem 1.25rem;
            font-family: inherit;
            font-size: .9375rem;
            font-weight: 500;
            color: var(--muted);
            background: #fff;
            border: 1.5px solid var(--border);
            border-radius: 10px;
            text-decoration: none;
            transition: background .18s, border-color .18s, color .18s;
        }

        .btn-back:hover {
            background: #f8faff;
            border-color: #c7d2fe;
            color: var(--blue);
        }

        .btn-back svg { width: 17px; height: 17px; transition: transform .2s; flex-shrink: 0; }
        .btn-back:hover svg { transform: translateX(-3px); }

        /* ── Info box ── */
        .info-box {
            display: flex;
            gap: .625rem;
            padding: .875rem 1rem;
            background: var(--info-bg);
            border: 1px solid var(--info-border);
            border-radius: 10px;
            margin-top: 1.5rem;
        }

        .info-box svg { width: 16px; height: 16px; color: var(--blue); flex-shrink: 0; margin-top: 1px; }

        .info-box p {
            font-size: .8125rem;
            color: var(--info-text);
            line-height: 1.55;
        }

        /* ── Alert (success / error flash) ── */
        .alert {
            display: flex;
            align-items: flex-start;
            gap: .625rem;
            padding: .875rem 1rem;
            border-radius: 10px;
            font-size: .875rem;
            margin-bottom: 1.25rem;
            animation: fadeUp .35s ease both;
        }

        .alert-success { background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; }
        .alert-error   { background: #fff5f5; border: 1px solid #fecaca; color: #991b1b; }
        .alert svg { width: 16px; height: 16px; flex-shrink: 0; margin-top: 1px; }

        /* Close button */
        .alert-close {
            margin-left: auto;
            background: none;
            border: none;
            cursor: pointer;
            color: inherit;
            opacity: .6;
            padding: 0;
            line-height: 1;
        }

        .alert-close:hover { opacity: 1; }

        @media (max-width: 480px) {
            .card { padding: 2rem 1.25rem; border-radius: 16px; }
            .header h1 { font-size: 1.3rem; }
        }
    </style>
</head>
<body>

<div class="card">

    <!-- Flash alerts (affichage dynamique via JS) -->
    <div id="alerts"></div>

    <!-- Header -->
    <div class="header">
        <div class="logo">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
        </div>
        <h1>Mot de passe oublié ?</h1>
        <p>Saisissez votre adresse e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.</p>
    </div>

    <!-- Formulaire -->
    <form class="form" id="forgotForm" novalidate>

        <!-- Champ Email -->
        <div>
            <label for="email">Adresse e-mail</label>
            <div class="input-wrap">
                <div class="input-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
                    </svg>
                </div>
                <input type="email" id="email" name="email"
                       placeholder="votre@email.com"
                       autocomplete="email"
                       required>
            </div>
            <div class="field-error" id="emailError">
                <svg fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd"/>
                </svg>
                <span id="emailErrorMsg">Veuillez saisir une adresse e-mail valide.</span>
            </div>
        </div>

        <!-- Bouton de soumission -->
        <button type="submit" class="btn-submit" id="submitBtn">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <span>Envoyer le lien</span>
        </button>

        <!-- Divider -->
        <div class="divider">ou</div>

        <!-- Retour à la connexion -->
        <a href="/login" class="btn-back">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
            Retour à la connexion
        </a>

    </form>

    <!-- Info box -->
    <div class="info-box">
        <svg fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clip-rule="evenodd"/>
        </svg>
        <p>Si vous ne recevez pas l'e-mail dans les 5 minutes, vérifiez votre dossier spam ou contactez l'assistance.</p>
    </div>

</div>

<script>
    const form     = document.getElementById('forgotForm');
    const emailEl  = document.getElementById('email');
    const errorDiv = document.getElementById('emailError');
    const errorMsg = document.getElementById('emailErrorMsg');
    const alerts   = document.getElementById('alerts');

    function showFieldError(msg) {
        emailEl.classList.add('has-error');
        errorDiv.style.display = 'flex';
        errorMsg.textContent   = msg;
    }

    function clearFieldError() {
        emailEl.classList.remove('has-error');
        errorDiv.style.display = 'none';
    }

    function showAlert(type, msg) {
        const icons = {
            success: `<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>`,
            error:   `<path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>`
        };

        const div = document.createElement('div');
        div.className = `alert alert-${type}`;
        div.innerHTML = `
            <svg fill="currentColor" viewBox="0 0 20 20">${icons[type]}</svg>
            <span>${msg}</span>
            <button class="alert-close" onclick="this.parentElement.remove()" aria-label="Fermer">
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>`;
        alerts.prepend(div);
        setTimeout(() => div.remove(), 6000);
    }

    emailEl.addEventListener('input', clearFieldError);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearFieldError();

        const email = emailEl.value.trim();
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            showFieldError('L\'adresse e-mail est requise.');
            return;
        }
        if (!emailRe.test(email)) {
            showFieldError('Veuillez saisir une adresse e-mail valide.');
            return;
        }

        /* ── Simulation d'envoi (remplacer par un vrai fetch vers votre API) ── */
        const btn = document.getElementById('submitBtn');
        btn.disabled = true;
        btn.innerHTML = `
            <svg style="animation:spin .8s linear infinite" width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
            </svg>
            <span>Envoi en cours…</span>`;

        await new Promise(r => setTimeout(r, 1500)); // Simuler un délai réseau

        btn.disabled = false;
        btn.innerHTML = `
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <span>Envoyer le lien</span>`;

        showAlert('success', `Un lien de réinitialisation a été envoyé à <strong>${email}</strong>.`);
        form.reset();

        /* Pour un vrai envoi, utiliser :
        const res = await fetch('/mot-de-passe-oublie', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': '...' },
            body: JSON.stringify({ email })
        });
        const data = await res.json();
        if (res.ok) showAlert('success', data.message);
        else showAlert('error', data.message || 'Une erreur est survenue.');
        */
    });

    /* Animation de rotation pour le spinner */
    const style = document.createElement('style');
    style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(style);
</script>

</body>
</html>