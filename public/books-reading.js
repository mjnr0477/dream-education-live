(function () {
  "use strict";
  function escapeBooksHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  window.renderBooksReading = function renderBooksReading() {
    const featuredBooks = [
      {
        title: "Featured book",
        description: "Explore the book and choose a bookstore through the universal link.",
        label: "Find a bookstore",
        url: "https://books2read.com/u/3Leqq0",
        featured: true
      }
    ];
    const universalBooks = [
      {
        "title": "Beyond Labels",
        "description": "Explores how guilt, fear, identity and social expectations can become mental constraints, and considers how honesty and self-understanding can help readers live more freely.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/QZ2Ko7"
      },
      {
        "title": "Silent Master",
        "description": "Examines how machines and technology can quietly replace human effort, reshape society and shift the balance of control and freedom.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/ZwxjM2"
      },
      {
        "title": "Seduction",
        "description": "Explores the psychology of attraction, influence and human connection, including the subtle dynamics that shape how people perceive and respond to one another.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/WKjdqx"
      },
      {
        "title": "Seduction",
        "description": "Explores the psychology of attraction, influence and human connection, including the subtle dynamics that shape how people perceive and respond to one another.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/V7jKx5"
      },
      {
        "title": "Won In Mind",
        "description": "Encourages readers to think beyond immediate pleasure, protect their future and build something lasting through deliberate choices.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/0zYVLP"
      },
      {
        "title": "The Naked Species",
        "description": "A call to look beyond status, consumerism and digital distraction, and to approach life with greater honesty, attention and purpose.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/RB9KMv"
      },
      {
        "title": "The Environment Shape You",
        "description": "Argues that the people and surroundings around us strongly influence behaviour, and encourages readers to shape their environment to support the life they want.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/vYrZwJ"
      },
      {
        "title": "Stay Awake",
        "description": "Invites readers to question the masks they wear, see the world more clearly and move toward a more authentic sense of self.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/lKZWgB"
      },
      {
        "title": "Optional Death",
        "description": "A reflection on the mind as a person's most important resource, urging readers to develop disciplined thinking and protect the choices that shape their lives.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/7kMXp7"
      },
      {
        "title": "New World",
        "description": "A manifesto for people who refuse to remain an afterthought, choose purpose and aim to become fully engaged in a world that can encourage passivity.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/jKrWjl"
      },
      {
        "title": "Men Resist Death",
        "description": "Reflects on ambition, purpose, masculinity and mortality, emphasizing the importance of the dreams and work a person builds.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/gK9lOK"
      },
      {
        "title": "Love Triangle",
        "description": "A relationship story of love, loss and unexpected connection, as Cate, David and Mathias confront changing feelings and the consequences of their choices.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/LragO0"
      },
      {
        "title": "Last Book",
        "description": "A reflection on the point at which advice and other people's experiences must give way to personal choices, responsibility and a path of one's own.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/8DkMpZ"
      },
      {
        "title": "Humanity Outweigh Materialism",
        "description": "Makes the case for valuing people and human connection above material possessions, and for not allowing small mistakes to erase the importance of others.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/zpDjGZ"
      },
      {
        "title": "Break the Chain",
        "description": "Encourages readers to recognize invisible constraints, take responsibility for their choices and regain control before limiting patterns take hold.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/7kMXDN"
      },
      {
        "title": "Additional book link",
        "description": "A Books2Read link shared separately; its title has not been matched to the verified catalogue.",
        "url": "https://books2read.com/u/YRB7MW"
      },
      {
        "title": "Additional book link",
        "description": "A Books2Read link shared separately; its title has not been matched to the verified catalogue.",
        "url": "https://books2read.com/u/aPNrMq"
      }
    ];
    const freeReading = [
      { title: "Pride and Prejudice", description: "Jane Austen's classic novel, available to read free from Project Gutenberg.", label: "Read free", url: "https://www.gutenberg.org/ebooks/1342" },
      { title: "The Adventures of Sherlock Holmes", description: "Arthur Conan Doyle's collection of detective stories, available free.", label: "Read free", url: "https://www.gutenberg.org/ebooks/1661" },
      { title: "Alice's Adventures in Wonderland", description: "Lewis Carroll's imaginative classic, available free.", label: "Read free", url: "https://www.gutenberg.org/ebooks/11" },
      { title: "OpenStax Textbooks", description: "Free, openly licensed textbooks for school and college subjects.", label: "Browse textbooks", url: "https://openstax.org/subjects" },
      { title: "Project Gutenberg", description: "Explore thousands of public-domain ebooks to read online or download.", label: "Browse free ebooks", url: "https://www.gutenberg.org/" }
    ];
    function card(book) {
      return '<article class="books-reading-card' + (book.featured ? ' is-featured' : '') + '">' +
        '<div class="books-reading-card-mark" aria-hidden="true"><span>BOOK</span></div>' +
        '<div class="books-reading-card-copy"><h3>' + escapeBooksHTML(book.title) + '</h3>' +
        '<p>' + escapeBooksHTML(book.description) + '</p>' +
        '<a class="books-reading-link" href="' + escapeBooksHTML(book.url) + '" target="_blank" rel="noopener noreferrer">' +
        escapeBooksHTML(book.label) + ' <span aria-hidden="true">↗</span></a></div></article>';
    }
    return '<div class="books-reading-workspace">' +
      '<section class="books-reading-intro"><span class="books-reading-eyebrow">BOOK SPOTLIGHT</span>' +
      '<h2>Discover your next read</h2>' +
      '<p>Browse all titles, compare available editions and prioritize the bookstore you prefer. You can also open the featured book or explore free learning resources.</p>' +
      '<a class="books-reading-primary" href="https://dream-ai-live.onrender.com/books.html">Browse all books & choose your store <span aria-hidden="true">↗</span></a>' +
      '</section><section class="books-reading-section" aria-labelledby="books-reading-featured-heading">' +
      '<div class="books-reading-section-heading"><span class="books-reading-eyebrow">FEATURED</span><h2 id="books-reading-featured-heading">Featured book</h2>' +
      '<p>Choose a bookstore from the universal link. Availability, formats and prices may vary by country.</p></div>' +
      '<div class="books-reading-grid">' + featuredBooks.map(card).join("") + '</div></section>' +
      '<section class="books-reading-section" aria-labelledby="books-reading-universal-heading">' +
      '<div class="books-reading-section-heading"><span class="books-reading-eyebrow">BOOKS2READ</span><h2 id="books-reading-universal-heading">Universal book links</h2>' +
      '<p>Choose a title to open its Books2Read page and explore available bookstores and formats.</p></div>' +
      '<div class="books-reading-grid">' + universalBooks.map(card).join("") + '</div></section>' +
      '<section class="books-reading-section books-reading-more" aria-labelledby="books-reading-more-heading">' +
      '<div class="books-reading-section-heading"><span class="books-reading-eyebrow">MORE TO EXPLORE</span><h2 id="books-reading-more-heading">Free books and learning</h2>' +
      '<p>Read classic stories or find free textbooks for your studies.</p></div>' +
      '<div class="books-reading-grid">' + freeReading.map(card).join("") + '</div></section>' +
      '<p class="books-reading-note">Dream Education links to external book and reading websites. Purchases, availability, pricing and terms are handled by those providers.</p></div>';
  };
})();
