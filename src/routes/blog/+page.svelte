<script>
	import { base } from '$app/paths';

	const posts = [
		{
			href: '/blog/posts/post1',
			title: 'Why a 100% Browser-Based RSA Key Generator?',
			description: 'An introduction to the privacy and security advantages of generating strong RSA key pairs directly in your browser with no data ever leaving your device.'
		},
		{
			href: '/blog/posts/post2',
			title: 'How the Web Crypto API Powers Secure Key Generation',
			description: 'A look at how modern browsers use the Web Cryptography API to perform cryptographically secure RSA key generation without any server involvement.'
		},
		{
			href: '/blog/posts/post3',
			title: '2048-bit vs 4096-bit: Which Key Size Should You Choose?',
			description: 'Practical guidance on balancing security strength, generation time, and real-world compatibility when selecting RSA key length.'
		},
		{
			href: '/blog/posts/post4',
			title: 'Understanding PEM Format and Key Headers',
			description: 'Explanation of the PEM encoding standard, the difference between PKCS#8 private keys and SubjectPublicKeyInfo public keys, and correct header/footer usage.'
		},
		{
			href: '/blog/posts/post5',
			title: 'Safe Handling of Generated Private Keys',
			description: 'Best practices for securely storing, using, and never accidentally exposing your freshly generated RSA private key.'
		},
		{
			href: '/blog/posts/post6',
			title: 'What Happens During RSA Key Generation in the Browser?',
			description: 'Step-by-step breakdown of the cryptographic operations, random number generation, and performance characteristics you experience when clicking Generate.'
		},
		{
			href: '/blog/posts/post7',
			title: 'Common RSA Key Use Cases After Generation',
			description: 'Quick overview of typical next steps: SSH authentication, code signing, TLS certificates, JWT signing, and how PEM format integrates with most tools.'
		}
	];
</script>

<svelte:head>
	<title>Blog | RSA Key Pair Generator Insights</title>
	<meta
		name="description"
		content="Articles and guides about secure, private RSA key generation directly in your browser."
	/>
</svelte:head>

<div class="container py-5 blog-index">
	<header class="blog-header text-center mb-5">
		<h1 class="display-4 fw-bold">
			<i class="bi bi-shield-lock-fill me-2"></i>
			Blog: RSA Key Pair Generator Insights
		</h1>
		<p class="lead text-body-secondary">
			Learn how to generate strong RSA keys securely in your browser,<br />
			understand the cryptography behind it, and follow best practices for key handling.
		</p>
	</header>

	<div class="posts-grid">
		{#each posts as post}
			<a href="{base}{post.href}" class="card post-card shadow-sm border-0 h-100 text-decoration-none">
				<div class="card-body d-flex flex-column">
					<h2 class="post-title card-title h4 mb-3">{post.title}</h2>
					<p class="post-description text-body-secondary flex-grow-1 mb-3">{post.description}</p>
					<span class="read-more text-primary fw-semibold mt-auto">
						Read more →
					</span>
				</div>
			</a>
		{/each}
	</div>
</div>

<style>
  .blog-index {
    padding-top: 1.5rem;
    padding-bottom: 7rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3.5rem;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid var(--glass-border);
  }

  .blog-header h1 {
    font-size: 2.8rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: var(--color-text-main);
    line-height: 1.15;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 1.75rem;
  }

  .post-card {
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    transition: all 0.28s cubic-bezier(0.165, 0.84, 0.44, 1);
    box-shadow: var(--glass-shadow);
    text-decoration: none;
    display: flex;
    flex-direction: column;
  }

  .post-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.18);
  }

  .post-card .card-body {
    padding: 1.75rem 1.5rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .post-title {
    font-size: 1.35rem;
    font-weight: 600;
    margin-bottom: 0.85rem;
    color: var(--color-text-main);
    line-height: 1.3;
  }

  .post-description {
    color: var(--color-text-muted);
    flex-grow: 1;
    margin-bottom: 1.25rem;
    font-size: 0.98rem;
    line-height: 1.65;
  }

  .read-more {
    color: var(--color-accent);
    font-weight: 600;
    font-size: 0.95rem;
    align-self: flex-start;
    transition: all 0.22s ease;
  }

  .post-card:hover .read-more {
    transform: translateX(8px);
    color: var(--color-accent-hover);
  }
</style>