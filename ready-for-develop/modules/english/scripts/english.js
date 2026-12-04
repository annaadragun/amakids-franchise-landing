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
