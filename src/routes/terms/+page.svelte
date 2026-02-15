<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Terms and Conditions | RSA Key Pair Generator</title>
	<meta
		name="description"
		content="Terms of use for the RSA Key Pair Generator — a free, client-side RSA key generation tool with no warranties or liability for key usage."
	/>
	<meta property="og:title" content="Terms and Conditions | RSA Key Pair Generator" />
	<meta
		property="og:description"
		content="Terms of use for the RSA Key Pair Generator — a free, client-side RSA key generation tool with no warranties or liability for key usage."
	/>
	<meta property="og:url" content="{base}/terms" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Terms and Conditions</p>
	</div>

	<article class="prose">
		<h1>Terms and Conditions</h1>

		<p class="post-meta">Effective Date: February 15, 2026</p>

		<h2>1. Acceptance of Terms</h2>
		<p>By accessing or using the <strong>RSA Key Pair Generator</strong> (the “Service”), you agree to be bound by these Terms and Conditions. If you do not agree, do not use the Service. The Service is provided free of charge and <strong>as-is</strong>.</p>

		<h2>2. Description of Service</h2>
		<p>The Service is a <strong>client-side only</strong> web application that uses the browser’s Web Crypto API to generate RSA key pairs (2048-bit or 4096-bit) in PEM format. All operations occur locally in your browser. <strong>No data is sent to any server</strong>. We do not store, log, or process any keys or user input.</p>

		<h2>3. No Warranties</h2>
		<p>The Service is provided “as is” and “as available” without any warranties of any kind, express or implied, including but not limited to:</p>
		<ul>
			<li>fitness for a particular purpose</li>
			<li>non-infringement</li>
			<li>accuracy or reliability of generated keys</li>
			<li>continuous availability or error-free operation</li>
		</ul>
		<p>We do not guarantee that keys generated meet any specific cryptographic standard beyond the parameters used (RSA-OAEP, SHA-256, public exponent 65537).</p>

		<h2>4. Limitation of Liability</h2>
		<p>To the fullest extent permitted by law, we shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising from:</p>
		<ul>
			<li>use of or inability to use the Service</li>
			<li>compromised keys due to user mishandling, insecure devices, malware, or clipboard attacks</li>
			<li>incorrect usage of generated keys in downstream applications</li>
			<li>browser bugs, Web Crypto API implementation differences, or operating system issues</li>
		</ul>
		<p>You are solely responsible for securely storing, transmitting, and using any generated keys.</p>

		<h2>5. User Responsibilities</h2>
		<p>You agree to:</p>
		<ul>
			<li>Use the Service only for lawful purposes</li>
			<li><strong>Never share private keys</strong> through insecure channels (email, chat, cloud pastebins, etc.)</li>
			<li>Understand that private keys are extremely sensitive and must be protected with industry-standard practices</li>
			<li>Not attempt to reverse-engineer, overload, or misuse the Service</li>
		</ul>

		<h2>6. Intellectual Property</h2>
		<p>The Service (design, text, code layout) is © AxelBase / open-source contributors where applicable. Generated keys belong solely to you — we claim no ownership or rights over them.</p>

		<h2>7. Termination</h2>
		<p>We may modify, suspend, or discontinue the Service at any time without notice or liability. These terms survive any termination of your access.</p>

		<h2>8. Governing Law</h2>
		<p>These terms are governed by the laws of Norway, without regard to conflict of law principles.</p>

		<h2>9. Changes to Terms</h2>
		<p>We may update these Terms from time to time. Continued use after changes constitutes acceptance of the new terms.</p>

		<p class="italic-note">The RSA Key Pair Generator exists to give users maximum privacy and control. <strong>Use responsibly</strong> — especially when handling private keys.</p>
	</article>
</div>

<style>
  .post-layout {
    max-width: 820px;
    padding-top: 2.5rem;
    padding-bottom: 5.5rem;
    margin: 0 auto;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 2rem;
    font-size: 0.95rem;
    color: var(--color-text-muted);
  }

  .breadcrumbs a {
    color: var(--color-accent);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .breadcrumbs a:hover {
    color: var(--color-accent-hover);
    text-decoration: underline;
  }

  .breadcrumbs span,
  .breadcrumbs p {
    margin: 0;
    color: inherit;
  }

  .prose {
    line-height: 1.82;
    font-size: 1.04rem;
  }

  .prose .post-meta {
    color: var(--color-text-muted);
    font-size: 0.96rem;
    margin-bottom: 2.5rem;
    padding-bottom: 1.1rem;
    border-bottom: 1px solid var(--glass-border);
    font-style: italic;
  }

  .prose h1 {
    font-size: 2.65rem;
    font-weight: 700;
    margin-bottom: 0.8rem;
    color: var(--color-text-main);
    line-height: 1.14;
  }

  .prose h2 {
    font-size: 1.95rem;
    font-weight: 600;
    margin: 3.2rem 0 1.3rem;
    padding-bottom: 0.65rem;
    border-bottom: 1px solid var(--glass-border);
    color: var(--color-text-main);
  }

  .prose p {
    margin-bottom: 1.45rem;
    color: var(--color-text-main);
  }

  .prose ul {
    padding-left: 1.8rem;
    margin-bottom: 1.5rem;
  }

  .prose ul li {
    margin-bottom: 0.7rem;
    color: var(--color-text-main);
  }

  .prose ul li::marker {
    color: var(--color-accent);
    font-size: 1.25rem;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    text-align: center;
    margin: 3.8rem 1rem 1.5rem;
    padding: 1.4rem 1.8rem;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 14px;
    backdrop-filter: blur(8px);
    font-size: 1.03rem;
  }

</style>