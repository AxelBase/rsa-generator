<script>
    import { generateRsaKeyPair } from '$lib/rsa-generator.js';
    import { fade, slide, fly } from 'svelte/transition';
      import { base } from '$app/paths';

    let bits = 2048;
    let privateKey = '';
    let publicKey = '';
    let isGenerating = false;
    let statusMessage = '';
    let toastMessage = '';
    let showToast = false;

    async function generateKeys() {
        isGenerating = true;
        statusMessage = "Crafting keys in your browser...";
        privateKey = ''; publicKey = '';
        try {
            const result = await generateRsaKeyPair(bits);
            privateKey = result.privatePem;
            publicKey = result.publicPem;
            statusMessage = '';
        } catch (err) {
            statusMessage = 'Error: ' + err.message;
        } finally {
            isGenerating = false;
        }
    }

    function copyToClipboard(text, label) {
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            toastMessage = `${label} copied!`;
            showToast = true;
            setTimeout(() => (showToast = false), 2500);
        });
    }

    function downloadFile(content, filename) {
        if (!content) return;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
</script>

<svelte:head>
	<title>RSA Key Pair Generator — 2048 & 4096-bit PEM Keys in Browser</title>
	<meta
		name="description"
		content="Generate secure 2048-bit or 4096-bit RSA key pairs entirely in your browser. 100% client-side, no data leaves your device. Free, private, and standards-compliant PEM output."
	/>
	<meta name="robots" content="index, follow" />
	<meta name="keywords" content="rsa key generator, rsa key pair, 2048 bit, 4096 bit, pem keys, client-side crypto, web crypto api, private key generator, ssh key generator" />

	<meta property="og:title" content="RSA Key Pair Generator — Secure Browser-Based Keys" />
	<meta
		property="og:description"
		content="Create strong RSA keys (2048/4096-bit) locally with Web Crypto API. No server, no tracking, PEM formatted for SSH, TLS, JWT, and more."
	/>
	<meta property="og:url" content="{base}/" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="{base}/AxelLab-Logo1.jpg" /> <!-- optional: add an OG image later -->

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="RSA Key Pair Generator — Secure Browser-Based Keys" />
	<meta
		name="twitter:description"
		content="Generate 2048/4096-bit RSA keys 100% in-browser. Privacy-first, no data transmission."
	/>
</svelte:head>

<main class="container py-4">
    <header class="text-center mb-5 pt-4" in:fade={{ duration: 1000 }}>
        <h1 class="display-4 fw-bold text-gradient mb-2">RSA Key Generator</h1>
        <p class="lead text-muted">Secure, instant, local keys for your next project.</p>
    </header>

    <section class="row justify-content-center mb-5">
        <div class="col-lg-11 col-xl-10" in:fly={{ y: 50, duration: 800, delay: 200 }}>
            <div class="glass-card p-4 p-md-5">
                <div class="row g-4">
                    <div class="col-md-4 border-end-md">
                        <h5 class="fw-bold mb-3 d-flex align-items-center gap-2">
                            <i class="bi bi-shield-lock text-primary"></i>
                            Configuration
                        </h5>
                        
                        <div class="mb-4">
                            <span class="d-block small text-muted mb-2">Select Strength</span>
                            <div class="btn-group w-100" role="group">
                                <input type="radio" class="btn-check" id="b2048" bind:group={bits} value={2048}>
                                <label class="btn btn-outline-info border-2" for="b2048">2048-bit</label>
                                
                                <input type="radio" class="btn-check" id="b4096" bind:group={bits} value={4096}>
                                <label class="btn btn-outline-info border-2" for="b4096">4096-bit</label>
                            </div>
                        </div>

                        <button class="btn btn-premium w-100 py-3 mb-2" on:click={generateKeys} disabled={isGenerating}>
                            {#if isGenerating}
                                <span class="spinner-border spinner-border-sm me-2"></span> Generating...
                            {:else}
                                <i class="bi bi-gear-fill me-2"></i> Generate Keys
                            {/if}
                        </button>

                        {#if statusMessage}
                            <div class="mt-3 small text-info text-center animate-pulse" transition:fade>
                                {statusMessage}
                            </div>
                        {/if}
                    </div>

                    <div class="col-md-8">
                        {#if privateKey}
                            <div in:slide={{ duration: 600 }}>
                                <div class="mb-4">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <span class="badge glass border-primary text-primary rounded-pill px-3">Private Key (PKCS#8)</span>
                                        <div class="d-flex gap-2">
                                            <button class="btn btn-sm btn-outline-secondary" on:click={() => copyToClipboard(privateKey, 'Private key')}>Copy</button>
                                            <button class="btn btn-sm btn-outline-secondary" on:click={() => downloadFile(privateKey, 'private.pem')}>Download</button>
                                        </div>
                                    </div>
                                    <textarea class="key-textarea form-control" style="height: 160px;" readonly>{privateKey}</textarea>
                                </div>
                                <div in:slide={{ delay: 200, duration: 600 }}>
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <span class="badge glass border-secondary text-muted rounded-pill px-3">Public Key</span>
                                        <div class="d-flex gap-2">
                                            <button class="btn btn-sm btn-outline-secondary" on:click={() => copyToClipboard(publicKey, 'Public key')}>Copy</button>
                                            <button class="btn btn-sm btn-outline-secondary" on:click={() => downloadFile(publicKey, 'public.pem')}>Download</button>
                                        </div>
                                    </div>
                                    <textarea class="key-textarea form-control" style="height: 100px;" readonly>{publicKey}</textarea>
                                </div>
                            </div>
                        {:else}
                            <div class="h-100 d-flex flex-column align-items-center justify-content-center py-5 text-muted opacity-50" in:fade>
                                <i class="bi bi-key-fill display-1 mb-3"></i>
                                <p class="fw-medium">Ready to secure your data?</p>
                                <small>Keys are generated locally and never leave your device.</small>
                            </div>
                        {/if}
                    </div>
                </div>
            </div>
        </div>
    </section>

<section id="about" class="row justify-content-center mb-5 scroll-margin-offset" in:fly={{ y: 30, duration: 800, delay: 400 }}>
	<div class="col-lg-10">
		<div class="glass-card p-4 p-md-5">
			<h2 class="h3 fw-bold mb-4 d-flex align-items-center gap-3">
				<span class="step-number m-0">?</span>
				What is AxelBase RSA Key Generator?
			</h2>
			<div class="row">
				<div class="col-md-8">
					<p class="lead">AxelBase RSA Key Pair Generator is a free, open, privacy-first web utility that lets you create strong RSA key pairs (2048-bit or 4096-bit) entirely inside your browser — with zero data ever leaving your device.</p>

					<p>Most online key generators require you to trust a remote server with your freshly created private key — even if only for a few seconds. That trust model introduces unnecessary risk: potential logging, temporary storage, man-in-the-middle interception, or future breaches. AxelBase eliminates that vector completely. Every cryptographic operation uses the browser’s built-in <strong>Web Crypto API</strong> (SubtleCrypto), which is sandboxed, audited by browser vendors, and draws entropy from secure system sources.</p>

					<p>Keys are generated using RSA-OAEP with SHA-256 hashing and the standard public exponent 65537. The private key is exported in modern PKCS#8 format and the public key in SubjectPublicKeyInfo (SPKI) format — both wrapped in standard PEM encoding so they work immediately with OpenSSH, OpenSSL, Java keystores, TLS clients, JWT libraries, code-signing tools, and most other RSA-consuming software.</p>

					<p>Generation happens locally and ephemerally. The private key exists only in protected browser memory during your session. As soon as you close the tab or refresh the page, it is gone forever — no cookies, no localStorage, no IndexedDB, no server round-trip. This design makes the tool suitable for high-sensitivity use cases: one-off SSH jump-host keys, temporary code-signing credentials, test PKI roots, travel-generated client certificates, or any situation where carrying hardware or installing software is impractical or risky.</p>

					<p>Performance is excellent on modern hardware: 2048-bit keys usually complete in under 2 seconds, while 4096-bit keys take 8–12 seconds depending on device capability. The slight delay for larger keys reflects the cubic scaling of prime search and modular arithmetic — but it buys you complete isolation from network-based threats.</p>

					<p>AxelBase is deployed as a static site on GitHub Pages. There are no analytics trackers, no backend, no user accounts, and no monetization beyond optional donations. The source is public, the cryptography is standards-compliant, and the privacy promise is architectural — not merely contractual.</p>

					<p class="text-muted mt-4"><em>Use responsibly:</em> Treat generated private keys with the same care you would give to physical cash or safe combinations. Download them immediately, store them encrypted, and never paste them into unsecured channels.</p>
				</div>
				<div class="col-md-4 d-none d-md-flex align-items-center justify-content-center">
					<i class="bi bi-shield-lock-fill display-1 text-primary opacity-25"></i>
				</div>
			</div>
		</div>
	</div>
</section>

<section id="how-to-use" class="row justify-content-center mb-5 scroll-margin-offset" in:fly={{ y: 30, duration: 800, delay: 500 }}>
	<div class="col-lg-10">
		<div class="glass-card p-4 p-md-5">
			<h2 class="h3 fw-bold mb-5 d-flex align-items-center gap-3">
				<i class="bi bi-info-circle text-primary"></i>
				How to Use the RSA Key Generator
			</h2>

			<div class="row g-4 mb-5">
				<div class="col-md-4 text-center">
					<div class="step-number mb-3">1</div>
					<h5 class="fw-bold">Select Key Strength</h5>
					<p class="small text-muted">Choose 2048-bit for fast generation and excellent everyday security (recommended for most users), or 4096-bit for the strongest classical protection and longer future-proofing. The radio buttons are clearly labeled.</p>
				</div>
				<div class="col-md-4 text-center">
					<div class="step-number mb-3">2</div>
					<h5 class="fw-bold">Start Generation</h5>
					<p class="small text-muted">Click the large <strong>Generate Key Pair</strong> button. The button disables and shows a spinner + status message while your browser performs the prime search and key math locally. No internet connection is required after the page loads.</p>
				</div>
				<div class="col-md-4 text-center">
					<div class="step-number mb-3">3</div>
					<h5 class="fw-bold">Handle Your Keys</h5>
					<p class="small text-muted">Once complete, both keys appear in readable text areas. Use the <strong>Copy</strong> buttons (clipboard access) or <strong>Download .pem</strong> links to save private_key.pem and public_key.pem files securely.</p>
				</div>
			</div>

			<div class="alert alert-info small">
				<strong>Important reminders:</strong> Immediately move the private key to an encrypted location (password manager, encrypted USB, hardware token). Never email it, upload it to cloud storage without client-side encryption, or commit it to version control. The public key can be shared freely.
			</div>

			<p class="text-muted mt-4">The entire process takes seconds to a dozen seconds depending on key size and device. No account, no installation, no tracking — just cryptography where it belongs: on your machine.</p>
		</div>
	</div>
</section>

<section id="faq" class="row justify-content-center mb-5 pb-5 scroll-margin-offset" in:fly={{ y: 30, duration: 800, delay: 600 }}>
	<div class="col-lg-10">
		<div class="glass-card p-4 p-md-5">
			<h2 class="fw-bold mb-4 text-center">Frequently Asked Questions</h2>

			<div class="accordion accordion-flush" id="rsaFaq">

				<div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-25">
					<button
						class="accordion-button-custom py-3 w-100 text-start d-flex justify-content-between align-items-center"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target="#faq1"
						aria-expanded="true"
						aria-controls="faq1">
						<span>Is generating RSA keys in a browser actually secure?</span>
						<i class="bi bi-chevron-down small"></i>
					</button>
					<div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#rsaFaq">
						<div class="accordion-body text-muted">
							Yes — when done correctly. The Web Crypto API is a W3C standard implemented in every major browser (Chrome, Firefox, Safari, Edge). It uses OS-level secure random number generators and runs in a highly restricted sandbox. Private keys never touch the network or disk unless you explicitly save them. This approach is often <em>more</em> secure than many “offline” tools that write temporary files or rely on outdated libraries.
						</div>
					</div>
				</div>

				<div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-25">
					<button
						class="accordion-button-custom py-3 w-100 text-start d-flex justify-content-between align-items-center collapsed"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target="#faq2"
						aria-expanded="false"
						aria-controls="faq2">
						<span>What’s the real difference between 2048-bit and 4096-bit keys?</span>
						<i class="bi bi-chevron-down small"></i>
					</button>
					<div id="faq2" class="accordion-collapse collapse" data-bs-parent="#rsaFaq">
						<div class="accordion-body text-muted">
							2048-bit keys remain secure against classical factoring attacks through at least the early 2030s and are accepted everywhere (TLS, SSH, code signing, JWTs). 4096-bit keys roughly double the bit strength, offering a larger margin against hypothetical future advances in cryptanalysis or quantum-assisted classical attacks. However, they are slower for private-key operations (signing/decrypting) and may not be supported by very old or embedded devices. For most users in 2026, 2048-bit is the practical sweet spot.
						</div>
					</div>
				</div>

				<div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-25">
					<button
						class="accordion-button-custom py-3 w-100 text-start d-flex justify-content-between align-items-center collapsed"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target="#faq3"
						aria-expanded="false"
						aria-controls="faq3">
						<span>Can I use these keys for SSH, TLS, or code signing?</span>
						<i class="bi bi-chevron-down small"></i>
					</button>
					<div id="faq3" class="accordion-collapse collapse" data-bs-parent="#rsaFaq">
						<div class="accordion-body text-muted">
							Yes — the PEM format (PKCS#8 private, SPKI public) is compatible with OpenSSH (<code>ssh-keygen -i</code>), OpenSSL (<code>openssl req</code>), Java keystores, most JWT libraries, and code-signing tools. Just save the files and import them as usual. Never use generated keys for production root CAs without additional hardening.
						</div>
					</div>
				</div>

				<div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-25">
					<button
						class="accordion-button-custom py-3 w-100 text-start d-flex justify-content-between align-items-center collapsed"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target="#faq4"
						aria-expanded="false"
						aria-controls="faq4">
						<span>Why does 4096-bit take so long?</span>
						<i class="bi bi-chevron-down small"></i>
					</button>
					<div id="faq4" class="accordion-collapse collapse" data-bs-parent="#rsaFaq">
						<div class="accordion-body text-muted">
							RSA key generation involves finding two large prime numbers and performing expensive modular arithmetic. The computational complexity scales roughly with the cube of the bit length, so 4096-bit takes noticeably longer (8–12 seconds on modern hardware) than 2048-bit (less than 2 seconds). This is normal and expected — even native tools like OpenSSL show similar timing differences.
						</div>
					</div>
				</div>

				<div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-25">
					<button
						class="accordion-button-custom py-3 w-100 text-start d-flex justify-content-between align-items-center collapsed"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target="#faq5"
						aria-expanded="false"
						aria-controls="faq5">
						<span>What should I do with the private key right after generation?</span>
						<i class="bi bi-chevron-down small"></i>
					</button>
					<div id="faq5" class="accordion-collapse collapse" data-bs-parent="#rsaFaq">
						<div class="accordion-body text-muted">
							Download it immediately using the button (creates private_key.pem). Move it to an encrypted location: password manager with file support, encrypted USB drive, or hardware security key. Set file permissions to 600/400. Add it to ssh-agent for SSH use instead of leaving the file exposed. Never paste it into chat, email, or cloud notes.
						</div>
					</div>
				</div>

			</div>
		</div>
	</div>
</section></main>

{#if showToast}
    <div class="toast-container position-fixed bottom-0 end-0 p-4" style="margin-bottom: 80px; z-index: 2000;" in:fly={{ y: 20 }} out:fade>
        <div class="toast show glass border-info text-main shadow-lg" role="alert">
            <div class="toast-body d-flex align-items-center gap-3">
                <div class="icon-bubble bg-success bg-opacity-10 text-success" style="width: 32px; height: 32px;">
                    <i class="bi bi-check-lg"></i>
                </div>
                <span class="fw-bold">{toastMessage}</span>
                <button type="button" class="btn-close ms-auto" on:click={() => (showToast = false)} aria-label="Close"></button>
            </div>
        </div>
    </div>
{/if}

<style>
    .scroll-margin-offset {
        scroll-margin-top: 120px;
    }

    .step-number {
        background: linear-gradient(135deg, var(--color-accent), var(--color-accent-hover));
        color: white;
        width: 35px;
        height: 35px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        box-shadow: 0 4px 10px rgba(3, 169, 244, 0.3);
    }

    .icon-bubble {
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .accordion-button-custom {
        background: transparent;
        border: none;
        color: var(--color-text-main);
        font-weight: 600;
        transition: color 0.3s;
    }

    .accordion-button-custom:hover {
        color: var(--color-accent);
    }

    .accordion-button-custom:focus {
        outline: none;
    }

    @media (min-width: 768px) { 
        .border-end-md { 
            border-right: 1px solid var(--glass-border) !important; 
            padding-right: 2.5rem; 
        } 
    }

    .animate-pulse { animation: pulse 2s infinite; }
    @keyframes pulse { 0% { opacity: 0.6; } 50% { opacity: 1; } 100% { opacity: 0.6; } }

    :global([data-bs-theme="dark"]) .accordion-item {
        border-color: rgba(255, 255, 255, 0.1) !important;
    }
</style>