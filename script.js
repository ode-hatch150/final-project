const weekDetails = document.getElementById('weekDetails');
const weekButtons = document.querySelectorAll('.week-btn');
const homeBtn = document.getElementById('homeBtn');
const workBtn = document.getElementById('workBtn');
const toggleThemeBtn = document.getElementById('toggleThemeBtn');

const weeksData = {
  week1: `
    <h4>Week 1: Git, GitHub & Web Basics (HTML + CSS)</h4>
    <ul>
      <li>What is Web Development & How Websites Work (Front-end, Back-end, Full Stack)</li>
      <li>Install Git, Set up GitHub, Learn git init, add, commit, status, push</li>
      <li>Create your first GitHub repository, push a test file</li>
      <li>Introduction to HTML: basic tags (headings, paragraphs, images, links)</li>
      <li>HTML Lists, Forms, Inputs, Tables</li>
      <li>Introduction to CSS: selectors, colors, fonts, margins, padding</li>
      <li>Project: Personal Profile Page (with Git commits & push to GitHub)</li>
    </ul>
  `,
  week2: `
    <h4>Week 2: CSS Layout, Flexbox, Grid & Responsive Design</h4>
    <ul>
      <li>CSS Box Model, Display property</li>
      <li>CSS Flexbox: main concepts (flex-direction, justify-content, align-items)</li>
      <li>Flexbox Practice & Examples</li>
      <li>CSS Grid Basics: columns, rows, grid-gap</li>
      <li>Responsive Design: Media queries</li>
      <li>Google Fonts, CSS transitions, hover effects</li>
      <li>Project: Product Landing Page (Git commits & push)</li>
    </ul>
  `,
  week3: `
    <h4>Week 3: JavaScript Essentials</h4>
    <ul>
      <li>JS Introduction, variables, data types, operators</li>
      <li>Functions, conditionals (if-else), loops (for, while)</li>
      <li>Arrays & Objects</li>
      <li>Introduction to DOM (querySelector, getElementById)</li>
      <li>Event Listeners (click, input, submit)</li>
      <li>Form validation basics</li>
      <li>Project: Interactive To-Do List (with DOM and events, push to GitHub)</li>
    </ul>
  `,
  week4: `
    <h4>Week 4: Tailwind CSS</h4>
    <ul>
      <li>What is Tailwind CSS, Install Tailwind via CDN</li>
      <li>Utility classes for layout (margin, padding, flex, grid)</li>
      <li>Text and color classes</li>
      <li>Responsive and hover states</li>
      <li>Customizing Tailwind config (if time permits)</li>
      <li>Tailwind animations and buttons</li>
      <li>Project: Blog Homepage Layout (using Tailwind, push to GitHub)</li>
    </ul>
  `,
  week5: `
    <h4>Week 5: APIs & JavaScript Projects</h4>
    <ul>
      <li>What is an API, Introduction to JSON</li>
      <li>Fetch API basics (GET requests)</li>
      <li>Working with API response data</li>
      <li>Async/Await in JavaScript</li>
      <li>Error Handling in Fetch</li>
      <li>Build a Weather App: Design layout</li>
      <li>Complete Weather App: Connect API & test (push to GitHub)</li>
    </ul>
  `,
  week6: `
    <h4>Week 6: Final Capstone Project & Deployment</h4>
    <ul>
      <li>Plan Portfolio Website (pages, sections, layout)</li>
      <li>Build Home & About Pages</li>
      <li>Projects Showcase (embedding weekly projects)</li>
      <li>Add Contact Form and Tailwind CSS design improvements</li>
      <li>Add final interactivity with JavaScript (like a theme toggle if possible)</li>
      <li>Deploy on GitHub Pages / Netlify and final GitHub push</li>
    </ul>
  `
};

function clearActive() {
  weekButtons.forEach(btn => btn.classList.remove('active'));
}

weekButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    clearActive();
    btn.classList.add('active');
    const week = btn.id.replace('Btn', '');
    weekDetails.innerHTML = weeksData[week];
  });
});

homeBtn.addEventListener('click', () => {
  clearActive();
  weekDetails.innerHTML = '<p class="text-center italic">Click any week above to see the detailed tasks.</p>';
});

workBtn.addEventListener('click', () => {
  clearActive();
  weekDetails.innerHTML = '<h4 class="text-purple-300 font-bold text-2xl mb-3">Work Section</h4><p class="text-purple-200">Here you can add your work-related content.</p>';
});

toggleThemeBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
});
