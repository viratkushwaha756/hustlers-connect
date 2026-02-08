// Portfolio Detail Page JavaScript

// Get project data from URL parameters or localStorage
function loadProjectData() {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('id') || localStorage.getItem('selectedProjectId');
    
    // Project data (in a real app, this would come from an API)
    const projects = {
        '1': {
            title: 'AI Analytics Platform',
            subtitle: 'Comprehensive analytics platform using machine learning',
            client: 'Fortune 500 Company',
            industry: 'Technology',
            year: '2024',
            overview: 'Developed a comprehensive analytics platform using machine learning to provide real-time business insights and predictive analytics.',
            challenge: 'The client needed a solution to process and analyze massive amounts of data in real-time, providing actionable insights to decision-makers.',
            solution: 'We built a scalable AI platform using advanced machine learning algorithms, cloud infrastructure, and real-time data processing capabilities.',
            results: 'The platform processes over 1 million data points per minute, providing insights that led to a 35% increase in operational efficiency and 20% cost reduction.',
            technologies: ['Machine Learning', 'Python', 'TensorFlow', 'Cloud Computing', 'Real-time Analytics']
        },
        '2': {
            title: 'Intelligent Chatbot Solution',
            subtitle: 'AI-powered customer service chatbot',
            client: 'E-commerce Platform',
            industry: 'Retail',
            year: '2024',
            overview: 'Created an AI-powered customer service chatbot that handles 80% of customer inquiries automatically.',
            challenge: 'The client was overwhelmed with customer service requests, leading to long wait times and decreased customer satisfaction.',
            solution: 'We developed a sophisticated chatbot using natural language processing and machine learning to understand and respond to customer queries.',
            results: 'The chatbot now handles 80% of inquiries automatically, reducing response time from 2 hours to under 30 seconds and improving customer satisfaction by 45%.',
            technologies: ['NLP', 'Machine Learning', 'Python', 'Dialogflow', 'API Integration']
        }
    };
    
    const project = projects[projectId] || projects['1']; // Default to first project
    
    // Update page content
    document.getElementById('project-title').textContent = project.title;
    document.getElementById('project-subtitle').textContent = project.subtitle;
    document.getElementById('project-client').textContent = project.client;
    document.getElementById('project-industry').textContent = project.industry;
    document.getElementById('project-year').textContent = project.year;
    document.getElementById('project-overview').textContent = project.overview;
    document.getElementById('project-challenge').textContent = project.challenge;
    document.getElementById('project-solution').textContent = project.solution;
    document.getElementById('project-results').textContent = project.results;
    
    // Update technologies
    const techContainer = document.getElementById('project-technologies');
    techContainer.innerHTML = '';
    project.technologies.forEach(tech => {
        const badge = document.createElement('div');
        badge.className = 'col-auto';
        badge.innerHTML = `<span class="badge-text">${tech}</span>`;
        techContainer.appendChild(badge);
    });
    
    // Update page title
    document.title = `${project.title} - Nubien Portfolio`;
}

// Load project data when page loads
document.addEventListener('DOMContentLoaded', loadProjectData);

