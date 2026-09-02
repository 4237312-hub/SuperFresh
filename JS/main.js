document.addEventListener('DOMContentLoaded', () => {
    // 1. Verificar si el usuario ha iniciado sesión (usando localStorage)
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    // Referencias a los botones de login de la interfaz
    const navLoginLink = document.getElementById('nav-login-link');
    const heroCtaBtn = document.getElementById('hero-cta-btn');
    const loginForm = document.getElementById('login-form');

    // 2. Actualizar el menú de navegación según el estado
    if (navLoginLink) {
        if (isLoggedIn) {
            navLoginLink.textContent = 'Cerrar Sesión';
            navLoginLink.href = '#';
            
            // Evento para cerrar sesión
            navLoginLink.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.setItem('isLoggedIn', 'false');
                alert('Has cerrado sesión correctamente.');
                window.location.href = 'index.html';
            });
        } else {
            navLoginLink.textContent = 'Iniciar Sesión';
            navLoginLink.href = 'login.html';
        }
    }

    // 3. Comportamiento del botón principal del Hero (Index)
    if (heroCtaBtn) {
        if (isLoggedIn) {
            heroCtaBtn.textContent = 'a Ir al Catálogo';
            heroCtaBtn.href = 'productos.html';
        } else {
            heroCtaBtn.textContent = ' Iniciar Sesión';
            heroCtaBtn.href = 'login.html';
        }
    }

    // 4. Lógica de la página de Login (login.html)
    if (loginForm) {
        const loginTitle = document.getElementById('login-title');
        const loginContainer = document.getElementById('login-container');

        if (isLoggedIn) {
            // Si entra a login.html teniendo la sesión activa
            loginTitle.textContent = 'Cerrar Sesión';
            loginContainer.innerHTML = `
                <h1 class="section-title">Sesión Activa</h1>
                <p style="margin-bottom: 1.5rem;">Actualmente tienes una sesión abierta.</p>
                <button id="btn-logout" class="btn" style="background-color: #d32f2f;">Cerrar Sesión</button>
            `;

            document.getElementById('btn-logout').addEventListener('click', () => {
                localStorage.setItem('isLoggedIn', 'false');
                alert('Sesión cerrada correctamente.');
                window.location.href = 'index.html';
            });
        } else {
            // Guardar la sesión al enviar el formulario
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                localStorage.setItem('isLoggedIn', 'true');
                alert('¡Inicio de sesión exitoso!');
                window.location.href = 'productos.html';
            });
        }
    }
    
});