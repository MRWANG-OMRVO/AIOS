export function renderNewsletter() {
  return `
    <section class="newsletter" data-section="newsletter" data-status="reserved">
      <!-- TODO: Reserved newsletter placeholder. -->
      <div class="newsletter__inner">
        <div>
          <p class="eyebrow">Reserved</p>
          <h2>Newsletter Placeholder</h2>
        </div>
        <form class="newsletter__form" aria-label="Reserved newsletter form">
          <input type="email" placeholder="sample@example.com" aria-label="Email placeholder">
          <button type="button">Submit</button>
        </form>
      </div>
    </section>
  `;
}
