'use strict';

const players = document.querySelectorAll('[data-english-player]');

players.forEach((player) => {
    const video = player.querySelector('video');
    const button = player.querySelector('[data-english-play]');

    video.controls = false;
    button.hidden = false;

    button.addEventListener('click', () => {
        video.controls = true;
        button.hidden = true;
        video.focus({ preventScroll: true });
        video.play().catch(() => {
            // The player retains its native controls so playback can be retried.
        });
    });

    video.addEventListener('play', () => {
        players.forEach((other) => {
            if (other !== player) other.querySelector('video').pause();
        });
    });
});

const levelTabList = document.querySelector('.en-level-tabs');
if (levelTabList) {
    const tabs = Array.from(levelTabList.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

    function selectLevel(index) {
        tabs.forEach((tab, position) => {
            const selected = position === index;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            panels[position].hidden = !selected;
        });
    }

    tabs.forEach((tab, index) => {
        const panel = panels[index];
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tab.id);
        panel.tabIndex = 0;

        tab.addEventListener('click', () => selectLevel(index));
        tab.addEventListener('keydown', (event) => {
            let nextIndex;
            switch (event.key) {
                case 'ArrowLeft':
                    nextIndex = (index - 1 + tabs.length) % tabs.length;
                    break;
                case 'ArrowRight':
                    nextIndex = (index + 1) % tabs.length;
                    break;
                case 'Home':
                    nextIndex = 0;
                    break;
                case 'End':
                    nextIndex = tabs.length - 1;
                    break;
                default:
                    return;
            }
            event.preventDefault();
            selectLevel(nextIndex);
            tabs[nextIndex].focus();
        });
    });

    selectLevel(0);
    levelTabList.hidden = false;
}
