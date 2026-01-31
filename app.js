// API Configuration
const API_URL = 'http://localhost:5000/api';

// Utility function for API calls
async function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
        },
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.error || 'Error en la solicitud');
        }
        
        return result;
    } catch (error) {
        console.error('API Error:', error);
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
    console.log('✅ MentrAI Frontend conectado al backend en:', API_URL);
});
