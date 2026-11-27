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
        "title": "The Architecture of Human Nature",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open universal link 1",
        "url": "https://books2read.com/u/47D9yj"
      },
      {
        "title": "The Architecture of Human Nature",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open universal link 2",
        "url": "https://books2read.com/u/m2p11r"
      },
      {
        "title": "Last Book",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/8DkMpZ"
      },
      {
        "title": "Won In Mind",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/0zYVLP"
      },
      {
        "title": "Beyond Labels",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/QZ2Ko7"
      },
      {
        "title": "Silent Master",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/ZwxjM2"
      },
      {
        "title": "Love Triangle",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/LragO0"
      },
      {
        "title": "Optional Death",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/7kMXp7"
      },
      {
        "title": "The Naked Species",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/RB9KMv"
      },
      {
        "title": "Seduction",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open universal link 1",
        "url": "https://books2read.com/u/WKjdqx"
      },
      {
        "title": "Seduction",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open universal link 2",
        "url": "https://books2read.com/u/V7jKx5"
      },
      {
        "title": "Stay Awake",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/lKZWgB"
      },
      {
        "title": "The Environment Shape You",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/vYrZwJ"
      },
      {
        "title": "Humanity Outweigh Materialism",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/zpDjGZ"
      },
      {
        "title": "Break the Chain",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/7kMXDN"
      },
      {
        "title": "New World",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/jKrWjl"
      },
      {
        "title": "Men Resist Death",
        "description": "Open this Books2Read page to see available bookstore choices and formats.",
        "label": "Open on Books2Read",
        "url": "https://books2read.com/u/gK9lOK"
      },
      {
        "title": "Additional book link",
        "description": "This universal link was shared separately; its title is not labelled in the current catalogue.",
        "label": "Open universal book link",
        "url": "https://books2read.com/u/YRB7MW"
      },
      {
        "title": "Additional book link",
        "description": "This universal link was shared separately; its title is not labelled in the current catalogue.",
        "label": "Open universal book link",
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
      '<p>Explore the featured book, browse Books2Read universal links, or choose free classics and educational textbooks.</p>' +
      '<a class="books-reading-primary" href="https://books2read.com/u/3Leqq0" target="_blank" rel="noopener noreferrer">Explore featured book <span aria-hidden="true">↗</span></a>' +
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
