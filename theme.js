// Theme Toggle with Light/Dark Mode using only ☀️ and 🌙 emojis

(function() {
    'use strict';

    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    const DARK_THEME_CLASS = 'dark-theme';
    const THEME_STORAGE_KEY = 'app-theme';

    // Initialize theme on page load
    function initializeTheme() {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Determine which theme to use
        const isDarkTheme = savedTheme ? savedTheme === 'dark' : prefersDark;
        
        // Apply theme
        if (isDarkTheme) {
            document.body.classList.add(DARK_THEME_CLASS);
            updateThemeButton(true);
        } else {
            document.body.classList.remove(DARK_THEME_CLASS);
            updateThemeButton(false);
        }
    }

    // Update button emoji and text
    function updateThemeButton(isDark) {
        if (themeToggleBtn) {
            themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
            themeToggleBtn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
        }
    }

    // Toggle theme
    function toggleTheme() {
        const isDarkMode = document.body.classList.toggle(DARK_THEME_CLASS);
        updateThemeButton(isDarkMode);
        localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? 'dark' : 'light');
    }

    // Event listener
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem(THEME_STORAGE_KEY)) {
            initializeTheme();
        }
    });

    // Initialize theme on load
    document.addEventListener('DOMContentLoaded', initializeTheme);
    
    // Also run before DOM is ready for faster theme application
    initializeTheme();

})();
