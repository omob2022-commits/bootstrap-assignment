import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { SearchFilter } from './components/SearchFilter.js';
import { CourseCards } from './components/CourseCards.js';
import { Products } from './components/Products.js';
import { TrackRecord } from './components/TrackRecord.js';
import { SuccessStories } from './components/SuccessStories.js';
import { Contact } from './components/Contact.js';
import { Partners } from './components/Partners.js';
import { Footer } from './components/Footer.js';

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');

    const components = [
        Navbar(),
        Hero(),
        SearchFilter(),
        CourseCards(),
        Products(),
        TrackRecord(),
        SuccessStories(),
        Contact(),
        Partners(),
        Footer()
    ];

    app.innerHTML = components.join('');
});
