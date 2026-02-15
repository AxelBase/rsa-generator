<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>What Happens During RSA Key Generation in the Browser? | RSA Key Pair Generator Blog</title>
	<meta
		name="description"
		content="Step-by-step explanation of the cryptographic operations and browser behaviors that occur when you generate an RSA key pair client-side."
	/>
	<meta
		property="og:title"
		content="What Happens During RSA Key Generation in the Browser? | RSA Key Pair Generator Blog"
	/>
	<meta
		property="og:description"
		content="Step-by-step explanation of the cryptographic operations and browser behaviors that occur when you generate an RSA key pair client-side."
	/>
	<meta property="og:url" content="{base}/blog/posts/post6" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 post-layout">
	<div class="breadcrumbs">
		<a href="{base}/blog">Blog</a>
		<span>/</span>
		<p>What Happens During RSA Key Generation in the Browser?</p>
	</div>

	<article class="prose">
		<h1>What Happens During RSA Key Generation in the Browser?</h1>

		<p class="post-meta">Published: February 15, 2026</p>

		<p>When you select a key size and click Generate several precise steps occur inside your browser within a fraction of a second to a few seconds depending on the chosen length. All of this happens locally using the Web Cryptography API with no communication to any server.</p>

		<p>First the browser receives the instruction to create an RSA key pair with a specific modulus length either 2048 or 4096 bits. It selects the RSA-OAEP algorithm along with SHA-256 as the hash function and uses the standard public exponent of 65537. These parameters are industry defaults that provide strong security and broad compatibility.</p>

		<h2>Random Number Generation</h2>
		<p>The most critical step is generating large random numbers that will form the primes and other components of the key. The browser draws high-entropy randomness from its secure random source which combines inputs like hardware events mouse movements network jitter and system-level entropy pools. This ensures the primes are unpredictable and the resulting key resists factoring attacks.</p>

		<h2>Prime Search and Key Construction</h2>
		<p>Using the random material the browser searches for two large prime numbers whose product will become the modulus. It performs probabilistic primality tests on candidate numbers until it finds suitable primes. Once the primes are found it computes the private exponent and other values needed for efficient decryption. All calculations occur in the browser’s secure cryptographic engine which is isolated from regular JavaScript code.</p>

		<h2>Export and Formatting</h2>
		<p>After the key pair is ready the private key is exported in PKCS#8 format and the public key in SubjectPublicKeyInfo format. These binary structures are converted to base64 strings. The tool then adds the standard PEM header and footer lines around the base64 content breaking it into 64-character lines for readability. At this point the keys are displayed in text areas and made available for copying or downloading.</p>

		<p>During the entire process the browser keeps the private key in protected memory that is inaccessible to other scripts or extensions. If you close the tab or refresh the page the keys are immediately discarded from memory. The progress indicator you see reflects the time spent mainly on prime generation and modular arithmetic especially noticeable with 4096-bit keys. This transparent local workflow is what makes browser-based generation both convenient and highly secure for one-time or occasional key creation.</p>
	</article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 5rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.75rem;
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
    color: var(--color-text-muted);
  }

  .prose {
    line-height: 1.85;
    font-size: 1.05rem;
  }

  .prose .post-meta {
    color: var(--color-text-muted);
    font-size: 0.95rem;
    margin-bottom: 2.25rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 1rem;
    font-style: italic;
  }

  .prose h1 {
    font-size: 2.6rem;
    font-weight: 700;
    margin-bottom: 0.75rem;
    color: var(--color-text-main);
    line-height: 1.15;
  }

  .prose h2 {
    font-size: 1.95rem;
    font-weight: 600;
    margin: 3rem 0 1.25rem;
    padding-bottom: 0.6rem;
    border-bottom: 1px solid var(--glass-border);
    color: var(--color-text-main);
  }

  .prose p {
    margin-bottom: 1.4rem;
    color: var(--color-text-main);
  }
</style>