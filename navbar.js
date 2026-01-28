class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .navbar {
          transition: all 0.3s ease;
        }
        .navbar.scrolled {
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          background-color: rgba(255, 255, 255, 0.98);
        }
        .nav-link {
          position: relative;
        }
        .nav-link:after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -2px;
          right: 0;
          background-color: #4F46E5;
          transition: width 0.3s ease;
        }
        .nav-link:hover:after {
          width: 100%;
          left: 0;
        }
        .mobile-menu {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease-out;
        }
        .mobile-menu.open {
          max-height: 500px;
        }
        @media (min-width: 768px) {
          .mobile-menu {
            max-height: none !important;
          }
        }
      </style>
      <nav class="navbar fixed w-full z-50 bg-white py-4 px-6 md:px-8">
        <div class="container mx-auto flex justify-between items-center">
          <a href="index.html" class="text-2xl font-bold text-primary flex items-center">
            <i data-feather="book-open" class="w-6 h-6 mr-2"></i>
            الدحيح المختصر
          </a>
          
          <div class="hidden md:flex space-x-2 space-x-reverse">
            <a href="index.html" class="nav-link px-4 py-2 text-gray-700 hover:text-primary">الرئيسية</a>
            <a href="books.html" class="nav-link px-4 py-2 text-gray-700 hover:text-primary">الكتب</a>
            <a href="reviews.html" class="nav-link px-4 py-2 text-gray-700 hover:text-primary">المراجعات</a>
            <a href="telegram.html" class="nav-link px-4 py-2 text-gray-700 hover:text-primary">تيليجرام</a>
            <a href="contact.html" class="nav-link px-4 py-2 text-gray-700 hover:text-primary">تواصل معنا</a>
          </div>
          
          <button id="mobile-menu-button" class="md:hidden text-gray-700 focus:outline-none">
            <i data-feather="menu" class="w-6 h-6"></i>
          </button>
        </div>
        
        <div id="mobile-menu" class="mobile-menu md:hidden bg-white">
          <div class="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <a href="index.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">الرئيسية</a>
            <a href="books.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">الكتب</a>
            <a href="reviews.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">المراجعات</a>
            <a href="telegram.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">تيليجرام</a>
            <a href="contact.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">تواصل معنا</a>
          </div>
        </div>
      </nav>
    `;

    // Mobile menu toggle
    const mobileMenuButton = this.shadowRoot.getElementById('mobile-menu-button');
    const mobileMenu = this.shadowRoot.getElementById('mobile-menu');

    mobileMenuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const icon = mobileMenuButton.querySelector('i');
      if (mobileMenu.classList.contains('open')) {
        icon.setAttribute('data-feather', 'x');
      } else {
        icon.setAttribute('data-feather', 'menu');
      }
      feather.replace();
    });

    // Navbar scroll effect
    const navbar = this.shadowRoot.querySelector('.navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Close mobile menu when a link is clicked
    const navLinks = this.shadowRoot.querySelectorAll('#mobile-menu a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileMenuButton.querySelector('i').setAttribute('data-feather', 'menu');
        feather.replace();
      });
    });
  }
}

customElements.define('custom-navbar', CustomNavbar);