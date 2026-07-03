export function renderFAQPreview() {
  return `
    <section class="section faq-preview" data-section="faq-preview">
      <!-- TODO: FAQ preview placeholder. -->
      <!-- TODO: Product Library / Brand Library reference placeholder. -->
      <div class="section__inner faq-preview__grid">
        <div>
          <p class="eyebrow">Support Placeholder</p>
          <h2>FAQ Preview</h2>
        </div>
        <div class="faq-list">
          <details open>
            <summary>Sample question title?</summary>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </details>
          <details>
            <summary>Sample question title?</summary>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </details>
          <details>
            <summary>Sample question title?</summary>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </details>
        </div>
      </div>
    </section>
  `;
}
