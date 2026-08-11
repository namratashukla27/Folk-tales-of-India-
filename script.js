// ================= STORY SLIDER =================
const stories = document.querySelectorAll('.story-card');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
let current = 0;

function showStory(index) {
    stories.forEach((story, i) => {
        story.classList.remove('active');
    });
    stories[index].classList.add('active');
}

// Initially show first story
showStory(current);

// Next button
nextBtn.addEventListener('click', () => {
    current = (current + 1) % stories.length;
    showStory(current);
});

// Previous button
prevBtn.addEventListener('click', () => {
    current = (current - 1 + stories.length) % stories.length;
    showStory(current);
});
