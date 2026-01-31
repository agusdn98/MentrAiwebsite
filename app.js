// API Configuration
const API_URL = '/api';

// Utility function for API calls
async function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        mode: 'cors',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        console.log('🔵 API Call:', method, `${API_URL}${endpoint}`);
        const response = await fetch(`${API_URL}${endpoint}`, options);
        console.log('🟢 Response status:', response.status);
        const result = await response.json();
        console.log('📦 Response data:', result);
        
        if (!response.ok) {
            throw new Error(result.error || 'Error en la solicitud');
        }
        
        return result;
    } catch (error) {
        console.error('🔴 API Error:', error);
        throw error;
    }
}

// Demo Request Handler
function setupDemoButtons() {
    const demoButtons = document.querySelectorAll('button');
    
    demoButtons.forEach(button => {
        if (button.textContent.includes('Reservar demo')) {
            button.addEventListener('click', openDemoModal);
        }
    });
}

function openDemoModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm';
    modal.innerHTML = `
        <div class="bg-[#131825] border border-slate-800 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-2xl font-display font-medium text-white">Solicitar Demo</h3>
                <button onclick="this.closest('.fixed').remove()" class="text-slate-400 hover:text-white">
                    <iconify-icon icon="lucide:x" width="24"></iconify-icon>
                </button>
            </div>
            
            <form id="demoForm" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-slate-300 mb-2">Nombre completo *</label>
                    <input type="text" name="name" required 
                        class="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-indigo-500 focus:outline-none">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-slate-300 mb-2">Email *</label>
                    <input type="email" name="email" required 
                        class="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-indigo-500 focus:outline-none">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-slate-300 mb-2">Empresa</label>
                    <input type="text" name="company" 
                        class="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-indigo-500 focus:outline-none">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-slate-300 mb-2">Teléfono</label>
                    <input type="tel" name="phone" 
                        class="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-indigo-500 focus:outline-none">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-slate-300 mb-2">Mensaje (opcional)</label>
                    <textarea name="message" rows="3" 
                        class="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-indigo-500 focus:outline-none resize-none"></textarea>
                </div>
                
                <div id="formMessage" class="hidden text-sm"></div>
                
                <button type="submit" 
                    class="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <span>Enviar solicitud</span>
                    <iconify-icon icon="lucide:send" width="18"></iconify-icon>
                </button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle form submission
    const form = document.getElementById('demoForm');
    form.addEventListener('submit', handleDemoSubmit);
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

async function handleDemoSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const messageDiv = document.getElementById('formMessage');
    
    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Disable button
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Enviando...</span>';
    
    try {
        const result = await apiCall('/demos/request', 'POST', data);
        
        // Show success message
        messageDiv.className = 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg';
        messageDiv.textContent = '✅ ' + result.message;
        messageDiv.classList.remove('hidden');
        
        // Reset form
        form.reset();
        
        // Close modal after 2 seconds
        setTimeout(() => {
            form.closest('.fixed').remove();
        }, 2000);
        
    } catch (error) {
        // Show error message
        messageDiv.className = 'text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg';
        messageDiv.textContent = '❌ ' + error.message;
        messageDiv.classList.remove('hidden');
        
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Enviar solicitud</span><iconify-icon icon="lucide:send" width="18"></iconify-icon>';
    }
}

// Authentication functions (for future use)
async function register(email, password, name, company) {
    return await apiCall('/auth/register', 'POST', { email, password, name, company });
}

async function login(email, password) {
    const result = await apiCall('/auth/login', 'POST', { email, password });
    if (result.token) {
        localStorage.setItem('authToken', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
    }
    return result;
}

function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
}

function getAuthToken() {
    return localStorage.getItem('authToken');
}

function isAuthenticated() {
    return !!getAuthToken();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setupDemoButtons();
    loadBlogPosts();
    setupBlogFilters();
    setupWaitlistForm();
    console.log('✅ MentrAI Frontend conectado al backend en:', API_URL);
});

// Waitlist form handler
function setupWaitlistForm() {
    const form = document.getElementById('waitlist-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = {
            name: formData.get('name') || form.querySelector('input[placeholder="Nombre"]').value,
            email: formData.get('email') || form.querySelector('input[placeholder="Email corporativo"]').value,
            company: formData.get('company') || form.querySelector('input[placeholder="Empresa"]').value,
            teamSize: formData.get('teamSize') || form.querySelector('select').value,
        };

        try {
            const submitButton = form.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            submitButton.textContent = 'Enviando...';

            // Here you would call your API endpoint
            // await apiCall('/waitlist', 'POST', data);

            // For now, just show success
            form.innerHTML = `
                <div class="text-center py-8">
                    <div class="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <iconify-icon icon="lucide:check" class="text-emerald-400" width="32"></iconify-icon>
                    </div>
                    <h3 class="text-2xl font-display font-medium text-white mb-2">¡Bienvenido a la lista!</h3>
                    <p class="text-indigo-200/70">Te contactaremos pronto con acceso prioritario.</p>
                </div>
            `;
        } catch (error) {
            alert('Error al enviar el formulario. Por favor, intenta de nuevo.');
            submitButton.disabled = false;
            submitButton.textContent = 'Unirse a la lista de espera';
        }
    });
}

// Blog functionality
const categoryMap = {
    'Todos': null,
    'AI Strategy': 'AI_STRATEGY',
    'Best Practices': 'BEST_PRACTICES',
    'Product Updates': 'PRODUCT_UPDATES',
    'Case Studies': 'CASE_STUDIES',
    'Insights': 'INSIGHTS',
    'General': 'GENERAL'
};

const categoryDisplayMap = {
    'AI_STRATEGY': 'AI Strategy',
    'BEST_PRACTICES': 'Best Practices',
    'PRODUCT_UPDATES': 'Product Updates',
    'CASE_STUDIES': 'Case Studies',
    'INSIGHTS': 'Insights',
    'GENERAL': 'General'
};

async function loadBlogPosts(category = null) {
    console.log('📚 Loading blog posts, category:', category);
    try {
        const endpoint = category ? `/blog?category=${category}` : '/blog';
        const result = await apiCall(endpoint);
        console.log('✅ Blog posts loaded:', result);
        
        if (result.success && result.data) {
            console.log('📝 Found', result.data.length, 'posts');
            renderBlogPosts(result.data);
        } else {
            console.error('❌ No blog data in response');
        }
    } catch (error) {
        console.error('🔴 Error loading blog posts:', error);
        const blogGrid = document.querySelector('#blog-grid');
        if (blogGrid) {
            blogGrid.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <p class="text-red-400">Error al cargar los artículos. Por favor, verifica que el backend esté corriendo.</p>
                    <p class="text-slate-500 text-sm mt-2">${error.message}</p>
                </div>
            `;
        }
    }
}

function renderBlogPosts(posts) {
    const blogGrid = document.querySelector('#blog-grid');
    if (!blogGrid) {
        console.error('Blog grid not found');
        return;
    }
    console.log('Rendering', posts.length, 'blog posts');

    blogGrid.innerHTML = posts.map((post, index) => `
        <article class="group bg-[#131825] rounded-2xl overflow-hidden border border-white/5 hover:border-indigo-500/30 transition-all duration-300 animate-on-scroll" style="animation-delay: ${index * 100}ms;">
            <div class="h-48 bg-gradient-to-br ${getGradientForCategory(post.category)} relative overflow-hidden">
                ${post.coverImage ? `
                    <div class="absolute inset-0 bg-[url('${post.coverImage}')] bg-cover bg-center opacity-20"></div>
                ` : ''}
                <div class="absolute top-4 left-4">
                    <span class="px-3 py-1 ${getBadgeStyleForCategory(post.category)} rounded-full text-xs font-medium">
                        ${categoryDisplayMap[post.category]}
                    </span>
                </div>
            </div>
            <div class="p-6">
                <div class="flex items-center gap-2 text-xs text-slate-500 mb-3">
                    <span>${post.author}</span>
                    <span>•</span>
                    <span>${formatDate(post.createdAt)}</span>
                    <span>•</span>
                    <span>${post.readTime} min</span>
                </div>
                <h3 class="text-xl font-display font-medium text-white mb-3 group-hover:text-indigo-400 transition-colors">
                    ${post.title}
                </h3>
                <p class="text-sm text-slate-400 leading-relaxed mb-4">
                    ${post.excerpt}
                </p>
                <a href="#" onclick="openBlogPost('${post.slug}'); return false;" class="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                    Leer artículo
                    <iconify-icon icon="lucide:arrow-right" width="16"></iconify-icon>
                </a>
            </div>
        </article>
    `).join('');
}

function setupBlogFilters() {
    const filterButtons = document.querySelectorAll('#blog button');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Update active state
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-indigo-600', 'text-white');
                btn.classList.add('bg-slate-800', 'text-slate-300');
            });
            e.target.classList.remove('bg-slate-800', 'text-slate-300');
            e.target.classList.add('bg-indigo-600', 'text-white');
            
            // Load posts for selected category
            const categoryText = e.target.textContent;
            const category = categoryMap[categoryText];
            loadBlogPosts(category);
        });
    });
}

async function openBlogPost(slug) {
    try {
        const result = await apiCall(`/blog/${slug}`);
        
        if (result.success) {
            showBlogModal(result.data);
        }
    } catch (error) {
        console.error('Error loading blog post:', error);
    }
}

function showBlogModal(post) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-[100] overflow-y-auto bg-black/80 backdrop-blur-sm';
    modal.innerHTML = `
        <div class="min-h-screen px-4 py-8">
            <div class="max-w-4xl mx-auto bg-[#131825] rounded-2xl border border-slate-800 overflow-hidden">
                ${post.coverImage ? `
                    <div class="h-64 bg-gradient-to-br ${getGradientForCategory(post.category)} relative overflow-hidden">
                        <div class="absolute inset-0 bg-[url('${post.coverImage}')] bg-cover bg-center opacity-30"></div>
                    </div>
                ` : `
                    <div class="h-64 bg-gradient-to-br ${getGradientForCategory(post.category)}"></div>
                `}
                
                <div class="p-8 md:p-12">
                    <div class="flex justify-between items-start mb-6">
                        <div>
                            <span class="px-3 py-1 ${getBadgeStyleForCategory(post.category)} rounded-full text-xs font-medium">
                                ${categoryDisplayMap[post.category]}
                            </span>
                        </div>
                        <button onclick="this.closest('.fixed').remove()" class="text-slate-400 hover:text-white transition-colors">
                            <iconify-icon icon="lucide:x" width="24"></iconify-icon>
                        </button>
                    </div>
                    
                    <h1 class="text-4xl md:text-5xl font-display font-medium text-white mb-4">
                        ${post.title}
                    </h1>
                    
                    <div class="flex items-center gap-4 text-sm text-slate-400 mb-8 pb-8 border-b border-slate-800">
                        <span>${post.author}</span>
                        <span>•</span>
                        <span>${formatDate(post.createdAt)}</span>
                        <span>•</span>
                        <span>${post.readTime} min de lectura</span>
                        <span>•</span>
                        <span>${post.views} vistas</span>
                    </div>
                    
                    <div class="prose prose-invert prose-indigo max-w-none">
                        ${formatBlogContent(post.content)}
                    </div>
                    
                    ${post.tags && post.tags.length > 0 ? `
                        <div class="mt-12 pt-8 border-t border-slate-800">
                            <div class="flex flex-wrap gap-2">
                                ${post.tags.map(tag => `
                                    <span class="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-sm">
                                        #${tag}
                                    </span>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = '';
        }
    });
}

function formatBlogContent(content) {
    // Convert markdown-style content to HTML
    return content
        .split('\n\n')
        .map(paragraph => {
            if (paragraph.startsWith('# ')) {
                return `<h2 class="text-3xl font-display font-medium text-white mt-8 mb-4">${paragraph.slice(2)}</h2>`;
            } else if (paragraph.startsWith('## ')) {
                return `<h3 class="text-2xl font-display font-medium text-white mt-6 mb-3">${paragraph.slice(3)}</h3>`;
            } else if (paragraph.startsWith('- ')) {
                const items = paragraph.split('\n').map(item => 
                    item.startsWith('- ') ? `<li>${item.slice(2)}</li>` : item
                ).join('');
                return `<ul class="list-disc list-inside space-y-2 text-slate-300">${items}</ul>`;
            } else {
                return `<p class="text-slate-300 leading-relaxed mb-4">${paragraph}</p>`;
            }
        })
        .join('');
}

function getGradientForCategory(category) {
    const gradients = {
        'AI_STRATEGY': 'from-indigo-900/40 to-purple-900/40',
        'BEST_PRACTICES': 'from-emerald-900/40 to-teal-900/40',
        'PRODUCT_UPDATES': 'from-cyan-900/40 to-blue-900/40',
        'CASE_STUDIES': 'from-orange-900/40 to-red-900/40',
        'INSIGHTS': 'from-violet-900/40 to-fuchsia-900/40',
        'GENERAL': 'from-blue-900/40 to-indigo-900/40'
    };
    return gradients[category] || gradients.GENERAL;
}

function getBadgeStyleForCategory(category) {
    const styles = {
        'AI_STRATEGY': 'bg-indigo-500/20 border border-indigo-500/30 text-indigo-300',
        'BEST_PRACTICES': 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300',
        'PRODUCT_UPDATES': 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-300',
        'CASE_STUDIES': 'bg-orange-500/20 border border-orange-500/30 text-orange-300',
        'INSIGHTS': 'bg-violet-500/20 border border-violet-500/30 text-violet-300',
        'GENERAL': 'bg-blue-500/20 border border-blue-500/30 text-blue-300'
    };
    return styles[category] || styles.GENERAL;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

