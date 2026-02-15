<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Privacy Policy | RSA Key Pair Generator</title>
	<meta
		name="description"
		content="The RSA Key Pair Generator is 100% client-side and collects absolutely no personal data, usage information, or generated keys."
	/>
	<meta property="og:title" content="Privacy Policy | RSA Key Pair Generator" />
	<meta
		property="og:description"
		content="The RSA Key Pair Generator is 100% client-side and collects absolutely no personal data, usage information, or generated keys."
	/>
	<meta property="og:url" content="{base}/privacy" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Privacy Policy</p>
	</div>

	<article class="prose">
		<h1>Privacy Policy</h1>

		<p class="post-meta">Effective Date: February 15, 2026</p>

		<h2>1. Introduction</h2>
		<p>Welcome to the <strong>RSA Key Pair Generator</strong>, a purely client-side web utility. This Privacy Policy explains our practices regarding any information related to your use of the tool. Because the entire key generation process occurs <strong>exclusively in your browser</strong> using the Web Crypto API, <strong>we collect, store, transmit, or have access to zero personal data or generated keys</strong>. Our commitment is simple: <em>nothing leaves your device</em>.</p>

		<h2>2. Information We Do Not Collect</h2>
		<p>We do not collect any of the following:</p>
		<ul>
			<li><strong>Personal Identifiable Information (PII)</strong> — names, email addresses, phone numbers, or any other identifiers</li>
			<li><strong>Device or Network Information</strong> — IP addresses, browser fingerprints, screen resolution, operating system, or location data</li>
			<li><strong>Generated Keys or Input Data</strong> — private keys, public keys, key sizes selected, or any other information you see on screen</li>
			<li><strong>Usage Analytics</strong> — page views, session duration, click events, or feature interactions</li>
			<li><strong>Cookies or Local Identifiers</strong> — we do not set cookies, use localStorage for tracking, or create any persistent identifiers</li>
		</ul>
		<p>All processing is <strong>ephemeral and in-memory</strong>. When you leave or refresh the page, everything is discarded by the browser.</p>

		<h2>3. How the Tool Operates</h2>
		<p>When you select a key size and click Generate:</p>
		<ul>
			<li>The browser uses the <strong>Web Crypto API</strong> to create the RSA key pair locally</li>
			<li>Keys are formatted into PEM and displayed in text areas</li>
			<li>Copy and download actions use only browser-native APIs (<code>clipboard</code>, <code>Blob</code>, <code>URL.createObjectURL</code>)</li>
			<li><strong>No HTTP requests</strong> are made to any server — not even to fetch external resources beyond static CDNs used for styling</li>
		</ul>
		<p>Your private key <strong>never exists anywhere except in your browser’s memory</strong> during the session.</p>

		<h2>4. Third-Party Services & CDNs</h2>
		<p>We use Bootstrap CSS and JS from a public CDN (jsDelivr) for styling and toast notifications. These requests are static file deliveries only — no tracking scripts, no analytics, no user-specific parameters. No third-party service has access to your keys or behavior on this site.</p>

		<h2>5. Security Considerations</h2>
		<p>Although we collect nothing, security still depends on your environment:</p>
		<ul>
			<li>Use a modern, updated browser with a good extension/tracking blocker</li>
			<li>Avoid pasting private keys into unsecured applications or cloud services</li>
			<li>Download keys directly and store them securely (encrypted drive, password manager, etc.)</li>
		</ul>

		<h2>6. Children’s Privacy</h2>
		<p>The tool is not directed to children under 13. We do not knowingly process data from children.</p>

		<h2>7. Changes to This Policy</h2>
		<p>We may revise this policy to reflect minor clarifications. Any update will appear here with a new effective date.</p>

		<p class="italic-note">By using the RSA Key Pair Generator you acknowledge that <strong>no data collection occurs</strong>. Your privacy is protected by design — not by policy alone.</p>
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