document.addEventListener('DOMContentLoaded', function() {
    const audioPlayer = document.getElementById('audioPlayer');
    const soundButtons = document.querySelectorAll('.sound-btn');
    let currentlyPlaying = null;
    
    soundButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            playSound(this);
        });
        
        button.addEventListener('touchstart', function(e) {
            e.preventDefault();
            playSound(this);
        });
    });
    
    function playSound(button) {
        const soundFile = button.dataset.sound;
        
        if (!soundFile) {
            console.warn('No sound file specified for this button');
            return;
        }
        
        if (currentlyPlaying) {
            currentlyPlaying.classList.remove('playing');
        }
        
        const soundName = button.querySelector('.btn-label').textContent;
        if (typeof gtag !== 'undefined') {
            gtag('event', 'play_sound', {
                'sound_name': soundName,
                'sound_file': soundFile
            });
        }
        
        audioPlayer.currentTime = 0;
        audioPlayer.src = soundFile;
        audioPlayer.play()
            .then(() => {
                button.classList.add('playing');
                currentlyPlaying = button;
                
                navigator.vibrate && navigator.vibrate(50);
            })
            .catch(error => {
                console.error('Error playing sound:', error);
                alert('Could not play sound. Please check if the sound file exists.');
            });
    }
    
    audioPlayer.addEventListener('ended', function() {
        if (currentlyPlaying) {
            currentlyPlaying.classList.remove('playing');
            currentlyPlaying = null;
        }
    });
    
    audioPlayer.addEventListener('error', function(e) {
        console.error('Audio error:', e);
        if (currentlyPlaying) {
            currentlyPlaying.classList.remove('playing');
            currentlyPlaying = null;
        }
    });
    
    document.addEventListener('visibilitychange', function() {
        if (document.hidden && !audioPlayer.paused) {
            audioPlayer.pause();
            if (currentlyPlaying) {
                currentlyPlaying.classList.remove('playing');
            }
        }
    });
});