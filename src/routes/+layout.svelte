<script lang="ts">
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';
  import '../app.css';

  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function toggleTheme() {
    const current = document.body.dataset.bsTheme;
    document.body.dataset.bsTheme = current === 'dark' ? 'light' : 'dark';
  }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1050;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm" style="max-width: 1100px;">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="navbar-brand-logo" style="height: 35px;"/>
        <span class="fw-bold fs-4 text-main">AxelBase</span>
      </a>

      <div class="position-relative ms-2" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-3 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
          <span class="d-sm-none fw-semibold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount crypto-link"
            >
              <i class="bi bi-currency-bitcoin"></i> Buy via Crypto
            </a>
          </div>
        {/if}
      </div>
    </div>

    <div class="d-flex align-items-center gap-3">
      <ul class="nav d-none d-lg-flex align-items-center gap-2 m-0">
        <li><a class="nav-link-custom" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom" href="{base}/#how-to-use">Help</a></li>
        <li><a class="nav-link-custom" href="{base}/blog">Blog</a></li>
      </ul>

      <div class="vr d-none d-lg-block mx-2 opacity-25"></div>

      <button class="btn btn-theme-toggle rounded-circle p-0 d-flex align-items-center justify-content-center" 
              on:click={toggleTheme} aria-label="Toggle Theme">
        <i class="bi bi-moon-stars-fill fs-5" id="theme-icon"></i>
      </button>
    </div>
  </nav>
</header>

<slot />

<footer class="glass border-top py-4 mt-auto">
  <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center small text-muted">
    <span>&copy; {currentYear} AxelBase Premium RSA Tools</span>
    <div class="d-flex gap-4 mt-3 mt-sm-0">
      <a href="{base}/privacy" class="footer-link text-decoration-none">Privacy Policy</a>
      <a href="{base}/terms" class="footer-link text-decoration-none">Terms & Conditions</a>
    </div>
  </div>
</footer>

<style>
  :root {
    --brand-green: #008f39;
    --brand-green-hover: #00752e;
    --brand-light-green: rgba(0, 143, 57, 0.1);
  }

  .text-main { color: var(--color-text-main); }
  .navbar-brand-logo { transition: transform 0.3s; }
  .logo-group:hover .navbar-brand-logo { transform: rotate(-10deg) scale(1.1); }
  
  .nav-link-custom { 
    color: var(--color-text-muted); 
    font-weight: 600; 
    padding: 0.5rem 0.8rem; 
    transition: all 0.3s; 
    text-decoration: none;
    font-size: 0.95rem;
  }
  .nav-link-custom:hover { color: var(--brand-green); }

  /* Sample Styled BMAC Button */
  .bmac-button {
    background: var(--brand-green);
    font-size: 0.85rem;
    transition: all 0.3s ease;
  }
  .bmac-button:hover {
    background: var(--brand-green-hover);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 143, 57, 0.3);
  }

  /* Sample Styled Dropdown */
  .bmac-dropdown {
    position: absolute;
    top: 110%;
    left: 0;
    width: 240px;
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    border-radius: 16px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
    overflow: hidden;
    border: 1px solid var(--glass-border);
    z-index: 1000;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.95rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: var(--brand-light-green);
    color: var(--brand-green);
    padding-left: 28px;
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--brand-green);
    font-size: 1.05rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--brand-green);
    border-top: 1px solid var(--glass-border);
    justify-content: center !important;
  }

  .crypto-link {
    font-size: 0.85rem !important;
    gap: 5px;
  }

  .btn-theme-toggle { 
    width: 40px; height: 40px; 
    border: 1px solid var(--glass-border); 
    color: var(--color-text-main); 
    background: transparent; 
    transition: all 0.3s;
  }
  .btn-theme-toggle:hover { 
    background: var(--glass-border); 
    transform: scale(1.1);
  }

  #theme-icon { transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
  :global([data-bs-theme="dark"]) #theme-icon { transform: rotate(360deg); color: #ffca28; }
  
  .footer-link { color: var(--color-text-muted); transition: color 0.2s; }
  .footer-link:hover { color: var(--brand-green); }
</style>