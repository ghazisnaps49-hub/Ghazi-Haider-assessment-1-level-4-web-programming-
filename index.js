// 1. Data Structure: Add your actual local audio file paths to the 'src' property.
// Added extra items to demonstrate the 9-item pagination.
const audioSamples = [
    { id: 10, title: "Ah-Ha", src: "audio/ah-ha.mp3" },
    { id: 11, title: "Dan", src: "audio/dan.mp3" },
    { id: 12, title: "Back of the net", src: "audio/back-of-the-net.mp3" },
    { id: 13, title: "Bang out of order", src: "audio/bang.mp3" },
    { id: 14, title: "Jurassic Park", src: "audio/jurassic.mp3" },
    { id: 15, title: "Smell my cheese", src: "audio/cheese.mp3" },
    { id: 16, title: "Goal", src: "audio/goal.mp3" },
    { id: 17, title: "Kiss my face", src: "audio/kiss.mp3" },
    { id: 18, title: "Hello Partridge", src: "audio/hello.mp3" },
    { id: 19, title: "Liquid Football", src: "audio/liquid.mp3" }, // Page 2 starts here
    { id: 20, title: "Cashback", src: "audio/cashback.mp3" }
];

// 2. Global State Variables
let currentPage = 0;
const itemsPerPage = 9;
let currentlyPlaying = null; // Keeps track of audio to prevent overlapping playback

// DOM Elements
const gridContainer = document.getElementById('grid-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const bankTitle = document.getElementById('bank-title');

// 3. Render Grid Logic
function renderGrid() {
    gridContainer.innerHTML = ''; // Clear existing buttons
    
    // Calculate which items to show
    const startIndex = currentPage * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = audioSamples.slice(startIndex, endIndex);

    currentItems.forEach(sample => {
        // Create button element
        const btn = document.createElement('button');
        btn.className = 'sample-btn';
        
        // Setup internal HTML structure
        btn.innerHTML = `
            <div class="sample-id">${sample.id}.</div>
            <div class="sample-title">${sample.title}</div>
            <div class="sample-duration">Loading...</div>
        `;

        // Create audio object to dynamically fetch duration and play later
        const audioEl = new Audio(sample.src);
        
        // Dynamically extract and display duration once metadata is loaded
        audioEl.addEventListener('loadedmetadata', () => {
            const durationSpan = btn.querySelector('.sample-duration');
            durationSpan.textContent = audioEl.duration.toFixed(2);
        });

        // Handle Playback
        btn.addEventListener('click', () => {
            if (currentlyPlaying) {
                currentlyPlaying.pause();
                currentlyPlaying.currentTime = 0; // Reset previous track
            }
            audioEl.play();
            currentlyPlaying = audioEl;
        });

        gridContainer.appendChild(btn);
    });

    updatePaginationControls();
}

// 4. Pagination Logic
function updatePaginationControls() {
    const totalPages = Math.ceil(audioSamples.length / itemsPerPage);
    
    // Hide left arrow on first page
    prevBtn.style.display = currentPage === 0 ? 'none' : 'flex';
    
    // Hide right arrow on last page
    nextBtn.style.display = currentPage === totalPages - 1 ? 'none' : 'flex';

    // Update Banner Title
    bankTitle.textContent = `Sample Bank ${currentPage + 1}`;
}

prevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        renderGrid();
    }
});

nextBtn.addEventListener('click', () => {
    const totalPages = Math.ceil(audioSamples.length / itemsPerPage);
    if (currentPage < totalPages - 1) {
        currentPage++;
        renderGrid();
    }
});

// 5. Text-to-Speech (TTS) Logic
const ttsInput = document.getElementById('tts-input');
const ttsBtn = document.getElementById('tts-btn');

ttsBtn.addEventListener('click', () => {
    const text = ttsInput.value.trim();
    if (text !== '') {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Optional: stop active sample audio if TTS is playing
        if (currentlyPlaying) {
            currentlyPlaying.pause();
        }
        
        window.speechSynthesis.speak(utterance);
    }
});

// Initialize app on load
renderGrid();