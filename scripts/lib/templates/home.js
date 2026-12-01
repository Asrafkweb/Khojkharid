// Homepage body. Sections that depend on product data are added in Phase 3.
const { escapeHtml } = require('../html-utils');
const { renderGrid, renderCategoryIcons, groupByCategory } = require('./catalog');

function flashBanner(flash) {
  if (!flash || !flash.active) return '';
  const ends = flash.endDate ? ` <span class="flash__ends">Ends ${escapeHtml(formatEnd(flash.endDate))}</span>` : '';
  const badge = flash.badge ? `<span class="flash__badge" aria-hidden="true">${escapeHtml(flash.badge)}</span>` : '';
  return `    <section class="flash" aria-labelledby="flash-title">
      <div class="container flash__inner">
        ${badge}
        <div class="flash__text"><h2 id="flash-title">${escapeHtml(flash.title)}</h2><p>Limited-time offers on Daraz.${ends}</p></div>
        <a class="btn btn--primary btn--shop" href="/flash-sale/">${escapeHtml(flash.buttonText)} <svg class="arrow-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
      </div>
    </section>
`;
}

const formatEnd = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

function renderHome(products = [], flash = null) {
  const hasProducts = products.length > 0;
  const recent = [...products].sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated)).slice(0, 4);
  const productSections = hasProducts
    ? `    <section class="section" aria-labelledby="cat-title"><div class="container"><div class="section__head"><h2 id="cat-title">Shop by category</h2><a class="section__link" href="/categories/">See all <span aria-hidden="true">→</span></a></div>${renderCategoryIcons(groupByCategory(products), { all: true, scroll: true })}</div></section>
    <section class="section" aria-labelledby="recent-title"><div class="container"><div class="section__head"><h2 id="recent-title">Recently updated</h2><a class="section__link" href="/products/">See all <span aria-hidden="true">→</span></a></div>${renderGrid(recent).replace(' id="product-grid"', '')}<p class="section__more"><a class="btn btn--ghost" href="/products/">See all products</a></p></div></section>`
    : `    <section class="section" aria-labelledby="products-title">
      <div class="container">
        <h2 id="products-title">Products</h2>
        <div class="empty-state">
          <p><strong>No products are published yet.</strong></p>
          <p>Products appear here once they are added and verified. Categories and recently updated products will show automatically.</p>
        </div>
      </div>
    </section>`;
  return `    <section class="hero">
      <div class="container hero__inner">
        <div class="hero__copy">
          <h1>Find Better Products. Compare Smarter.</h1>
          <p class="hero__lead">Explore useful products, compare features and prices, and find shopping options that suit your needs.</p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="/products/">Explore Products</a>
            <a class="btn btn--ghost" href="/compare/">Compare Products</a>
          </div>
        </div>
        <aside class="hero__panel" aria-labelledby="how-title">
          <h2 id="how-title">How KhojKharid works</h2>
          <ol class="steps">
            <li><strong>Search or browse.</strong><span class="steps__more"> Narrow products by category, brand and price.</span></li>
            <li><strong>Compare up to four.</strong><span class="steps__more"> See features and specifications side by side.</span></li>
            <li><strong>Check the price on Daraz.</strong><span class="steps__more"> Prices change, so confirm on the seller's page.</span></li>
          </ol>
        </aside>
      </div>
    </section>

${flashBanner(flash)}${productSections}

    <section class="section section--tint" aria-labelledby="trust-title">
      <div class="container trust">
        <h2 id="trust-title">How we make money</h2>
        <p>KhojKharid helps you research and compare products. Many links on this site are affiliate links to Daraz. If you buy through one, we may earn a commission from qualifying purchases.</p>
        <p>We don't sell or ship products, and prices or availability can change on Daraz at any time. Read the full <a href="/affiliate-disclosure/">affiliate disclosure</a>.</p>
      </div>
    </section>`;
}

module.exports = { renderHome };
