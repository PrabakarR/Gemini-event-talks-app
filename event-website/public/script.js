
document.addEventListener('DOMContentLoaded', () => {
  const scheduleContainer = document.getElementById('schedule-container');
  const searchBar = document.getElementById('search-bar');

  // Fetch and render schedule
  const fetchSchedule = (category = '') => {
    let url = '/api/schedule';
    if (category) {
      url += `?category=${encodeURIComponent(category)}`;
    }

    fetch(url)
      .then(response => response.json())
      .then(data => {
        renderSchedule(data);
      })
      .catch(error => {
        console.error('Error fetching schedule:', error);
        scheduleContainer.innerHTML = '<p class="no-results">Could not load schedule. Please try again later.</p>';
      });
  };

  // Render the schedule
  function renderSchedule(schedule) {
    scheduleContainer.innerHTML = '';
    if (schedule.length === 0) {
      scheduleContainer.innerHTML = '<p class="no-results">No talks match your search.</p>';
      return;
    }

    schedule.forEach(item => {
      const talkElement = document.createElement('div');
      talkElement.classList.add('talk');
      
      if (item.category.includes('Break')) {
        talkElement.classList.add('break');
      }

      let speakersHTML = '';
      if (item.speakers && item.speakers.length > 0) {
        speakersHTML = `<p class="talk-speakers">by ${item.speakers.join(', ')}</p>`;
      }

      let categoryHTML = '';
      if (item.category && item.category.length > 0) {
        categoryHTML = item.category.map(cat => `<span>${cat}</span>`).join('');
      }
      
      const time = `${item.startTime} - ${item.endTime}`;

      talkElement.innerHTML = `
        <div class="talk-header">
          <div>
            <h2 class="talk-title">${item.title}</h2>
            ${speakersHTML}
          </div>
          <div class="talk-time">${time}</div>
        </div>
        <p class="talk-description">${item.description}</p>
        <div class="talk-category">
          ${categoryHTML}
        </div>
      `;
      scheduleContainer.appendChild(talkElement);
    });
  }

  // Search functionality
  searchBar.addEventListener('keyup', (e) => {
    fetchSchedule(e.target.value);
  });

  // Initial load
  fetchSchedule();
});
