export function renderBlogPreview() {
  return `
    <section class="section blog-preview" data-section="latest-articles">
      <!-- TODO: Latest articles placeholder. -->
      <!-- TODO: Brand Library / Product Library reference placeholder. -->
      <div class="section__inner">
        <div class="section-heading">
          <p class="eyebrow">Content Placeholder</p>
          <h2>Latest Articles</h2>
          <a href="/news">Read More</a>
        </div>
        <div class="article-grid">
          ${[1, 2, 3].map(() => `
            <article class="article-card">
              <p>Sample Topic</p>
              <h3>Sample Article Title</h3>
              <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
