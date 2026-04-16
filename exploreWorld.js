const travelRecommendation = {
  beaches: [
    {
      id: "b1",
      name: "Bali, Indonesia",
      imageUrl: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&q=80",
      description: "A tropical paradise known for its forested volcanic mountains, iconic rice paddies, beautiful beaches, and coral reefs. Bali's natural beauty and vibrant culture make it one of the world's top beach destinations.",
      bestTime: "April – October",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: "b2",
      name: "Maldives",
      imageUrl: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80",
      description: "The Maldives is a tropical nation in the Indian Ocean composed of 26 ring-shaped atolls with crystal-clear lagoons, vibrant coral reefs, and luxurious overwater bungalows.",
      bestTime: "November – April",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: "b3",
      name: "Phuket, Thailand",
      imageUrl: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&q=80",
      description: "Thailand's largest island offers everything from bustling beach resorts to tranquil hideaways. Known for its stunning beaches, clear waters, and vibrant nightlife.",
      bestTime: "November – March",
      rating: "⭐⭐⭐⭐"
    },
    {
      id: "b4",
      name: "Santorini, Greece",
      imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
      description: "Famous for its dramatic views, stunning sunsets, white-washed buildings, and beautiful blue-domed churches. Santorini's unique volcanic beaches and clifftop villages are unforgettable.",
      bestTime: "June – September",
      rating: "⭐⭐⭐⭐⭐"
    }
  ],
  temples: [
    {
      id: "t1",
      name: "Angkor Wat, Cambodia",
      imageUrl: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",
      description: "The largest religious monument in the world, Angkor Wat is a masterpiece of Khmer architecture. Built in the 12th century, its intricate carvings and massive towers rise dramatically from the jungle.",
      bestTime: "November – March",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: "t2",
      name: "Fushimi Inari, Japan",
      imageUrl: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=600&q=80",
      description: "Famous for its thousands of vermilion torii gates, which straddle a network of trails behind its main buildings. The path winds into the forested Mount Inari, with smaller shrines along the way.",
      bestTime: "March – May, Oct – Nov",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: "t3",
      name: "Wat Phra Kaew, Thailand",
      imageUrl: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600&q=80",
      description: "The Temple of the Emerald Buddha in Bangkok is considered the most sacred Buddhist temple in Thailand. Located within the grounds of the Grand Palace, it dazzles with its gold, mosaics, and mythological statues.",
      bestTime: "November – February",
      rating: "⭐⭐⭐⭐"
    },
    {
      id: "t4",
      name: "Borobudur, Indonesia",
      imageUrl: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=600&q=80",
      description: "A 9th-century Mahayana Buddhist temple in Central Java and the world's largest Buddhist temple. The monument features over 500 Buddha statues and 2,700 carved relief panels.",
      bestTime: "May – September",
      rating: "⭐⭐⭐⭐⭐"
    }
  ],
  countries: [
    {
      id: "c1",
      name: "France",
      imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
      description: "France is a country of extraordinary diversity — from the romantic streets of Paris to sun-drenched vineyards of Bordeaux, lavender fields of Provence, and the stunning French Riviera. A cultural and culinary paradise.",
      capital: "Paris",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: "c2",
      name: "Japan",
      imageUrl: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=600&q=80",
      description: "Japan is a country where ancient traditions meet futuristic innovation. From the neon-lit streets of Tokyo to serene bamboo forests of Kyoto, cherry blossom parks, and the iconic Mount Fuji.",
      capital: "Tokyo",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: "c3",
      name: "Brazil",
      imageUrl: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&q=80",
      description: "The largest country in South America, Brazil is home to the Amazon rainforest, stunning Atlantic beaches, vibrant festivals like Carnival, iconic landmarks like Christ the Redeemer, and incredible biodiversity.",
      capital: "Brasília",
      rating: "⭐⭐⭐⭐"
    },
    {
      id: "c4",
      name: "Italy",
      imageUrl: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600&q=80",
      description: "Italy captivates with its breathtaking art and architecture, world-renowned cuisine, picturesque coastlines, and millennia of history. From the Colosseum in Rome to the canals of Venice and the Amalfi Coast.",
      capital: "Rome",
      rating: "⭐⭐⭐⭐⭐"
    }
  ]
};

// =============================================
// Search Functions
// =============================================

function performSearch(query) {
  const q = query.toLowerCase().trim();
  if (!q) return null;

  if (q.includes("beach")) return { type: "Beaches", data: travelRecommendation.beaches };
  if (q.includes("temple")) return { type: "Temples", data: travelRecommendation.temples };
  if (q.includes("country") || q.includes("countries")) return { type: "Countries", data: travelRecommendation.countries };
  return null;
}

function renderResults(container, result) {
  if (!result) {
    container.innerHTML = `
      <div class="no-results">
        <p>🔍 No results found. Try searching for <strong>beach</strong>, <strong>temple</strong>, or <strong>country</strong>.</p>
      </div>`;
    return;
  }

  const { type, data } = result;
  container.innerHTML = `<h3 class="results-title">✨ Top ${type} Recommendations</h3>
    <div class="cards-row">
      ${data.map(item => `
        <div class="dest-card">
          <img src="${item.imageUrl}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80'" />
          <div class="dest-card-body">
            <h3>${item.name}</h3>
            <p class="rating">${item.rating}</p>
            <p>${item.description}</p>
            ${item.bestTime ? `<p class="tag">🗓️ Best time: ${item.bestTime}</p>` : ''}
            ${item.capital ? `<p class="tag">🏛️ Capital: ${item.capital}</p>` : ''}
          </div>
        </div>
      `).join('')}
    </div>`;
}

// Navbar search (redirects to home with results)
function searchDestinations() {
  const query = document.getElementById('searchInput').value;
  const isHome = !!document.getElementById('results');
  if (isHome) {
    const result = performSearch(query);
    renderResults(document.getElementById('results'), result);
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
  } else {
    window.location.href = `index.html#search-section`;
  }
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  const results = document.getElementById('results');
  if (results) results.innerHTML = '';
}

// Big search bar on home page
function searchDestinationsBig() {
  const query = document.getElementById('searchInputBig') ? document.getElementById('searchInputBig').value : '';
  const result = performSearch(query);
  renderResults(document.getElementById('results'), result);
}

function clearSearchBig() {
  if (document.getElementById('searchInputBig')) document.getElementById('searchInputBig').value = '';
  const results = document.getElementById('results');
  if (results) results.innerHTML = '';
}

// Allow pressing Enter in search fields
document.addEventListener('DOMContentLoaded', () => {
  const navInput = document.getElementById('searchInput');
  if (navInput) navInput.addEventListener('keydown', e => { if (e.key === 'Enter') searchDestinations(); });

  const bigInput = document.getElementById('searchInputBig');
  if (bigInput) bigInput.addEventListener('keydown', e => { if (e.key === 'Enter') searchDestinationsBig(); });
});
