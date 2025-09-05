<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
    <script src="https://unpkg.com/feather-icons"></script>
    <style>
        .gradient-bg {
            background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
        }
        .floating-notification {
            animation: slideIn 0.5s forwards, fadeOut 0.5s 2.5s forwards;
        }
        @keyframes slideIn {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    </style>
</head>
<body class="min-h-screen gradient-bg flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden">
        <div class="p-8">
            <div class="flex justify-center mb-8">
                <div class="bg-blue-100 p-4 rounded-full">
                    <i data-feather="lock" class="w-8 h-8 text-blue-600"></i>
                </div>
            </div>
            <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">Faça seu login</h2>
            
            <form id="loginForm" class="space-y-4">
                <div>
                    <label for="username" class="block text-sm font-medium text-gray-700 mb-1">Usuário</label>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i data-feather="user" class="text-gray-400"></i>
                        </div>
                        <input type="text" id="username" required class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Digite seu usuário">
                    </div>
                </div>
                
                <div>
                    <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i data-feather="key" class="text-gray-400"></i>
                        </div>
                        <input type="password" id="password" required class="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Digite sua senha">
                        <button type="button" id="togglePassword" class="absolute inset-y-0 right-0 pr-3 flex items-center">
                            <i data-feather="eye" class="text-gray-400 hover:text-gray-600"></i>
                        </button>
                    </div>
                </div>
                
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <input id="remember" type="checkbox" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                        <label for="remember" class="ml-2 block text-sm text-gray-700">Lembrar minha senha</label>
                    </div>
                    <a href="#" class="text-sm text-blue-600 hover:text-blue-500">Esqueceu a senha?</a>
                </div>
                
                <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200 ease-in-out transform hover:scale-105">
                    Entrar
                </button>
            </form>
        </div>
    </div>

    <!-- Floating Notification -->
    <div id="notification" class="fixed bottom-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden">
        <div class="bg-white rounded-lg shadow-lg p-4 max-w-sm mx-auto floating-notification">
            <div class="flex items-center">
                <i id="notificationIcon" data-feather="check-circle" class="w-6 h-6 mr-2"></i>
                <p id="notificationMessage" class="text-sm font-medium"></p>
            </div>
        </div>
    </div>

    <script>
        feather.replace();
        
        document.addEventListener('DOMContentLoaded', function() {
            const togglePassword = document.getElementById('togglePassword');
            const password = document.getElementById('password');
            const loginForm = document.getElementById('loginForm');
            const notification = document.getElementById('notification');
            const notificationMessage = document.getElementById('notificationMessage');
            const notificationIcon = document.getElementById('notificationIcon');
            
            // Toggle password visibility
            togglePassword.addEventListener('click', function() {
                const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
                password.setAttribute('type', type);
                togglePassword.innerHTML = feather.icons[type === 'password' ? 'eye' : 'eye-off'].toSvg();
            });
            
            // Handle form submission
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const username = document.getElementById('username').value;
                const passwordValue = document.getElementById('password').value;
                const remember = document.getElementById('remember').checked;
                
                // Simple validation
                if (passwordValue === '12345678') {
                    showNotification('Login efetuado com sucesso!', 'check-circle', 'text-green-500');
                    
                    if (remember) {
                        localStorage.setItem('rememberedUsername', username);
                    } else {
                        localStorage.removeItem('rememberedUsername');
                    }
                } else {
                    showNotification('Senha incorreta. Tente novamente.', 'alert-circle', 'text-red-500');
                }
            });
            
            // Check for remembered username
            const rememberedUsername = localStorage.getItem('rememberedUsername');
            if (rememberedUsername) {
                document.getElementById('username').value = rememberedUsername;
                document.getElementById('remember').checked = true;
            }
            
            // Show notification function
            function showNotification(message, icon, iconColor) {
                notificationMessage.textContent = message;
                notificationIcon.setAttribute('data-feather', icon);
                notificationIcon.className = `w-6 h-6 mr-2 ${iconColor}`;
                feather.replace();
                
                notification.classList.remove('hidden');
                notification.style.bottom = '20px';
                
                setTimeout(() => {
                    notification.classList.add('hidden');
                }, 3000);
            }
        });
    </script>
</body>
</html>
