/** Shared navigation, chatbot and listing notice. */
import React, { useEffect } from 'react';
import ChatbotWidget from '@site/src/components/ChatbotWidget';
import ListingNotice from '@site/src/components/ListingNotice';

export default function Root({ children }) {
  // Navbar: hide-on-scroll-down, show-on-scroll-up, blur when scrolled
  useEffect(() => {
    let lastY = window.scrollY;

    function onScroll() {
      const navbar = document.querySelector('.navbar');
      if (!navbar) return;
      const y = window.scrollY;

      // Blurred bg once user scrolls past 10px
      navbar.classList.toggle('navbar--scrolled', y > 10);

      // Hide when scrolling down past 80px, show when scrolling up
      // Don't hide if mobile sidebar is open
      const sidebarOpen = document.body.classList.contains('navbar-sidebar--show');
      if (!sidebarOpen) {
        if (y > lastY && y > 80) {
          navbar.classList.add('navbar--hidden');
        } else {
          navbar.classList.remove('navbar--hidden');
        }
      }

      lastY = y;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {children}

      <ChatbotWidget />
      <ListingNotice />
    </>
  );
}
