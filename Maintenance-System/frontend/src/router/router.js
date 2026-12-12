import { loginController } from '../controllers/loginController.js';
import { registerController } from '../controllers/registerController.js';
import { forgotPasswordController } from '../controllers/forgotPasswordController.js';
import { dashboardController } from '../controllers/dashboardController.js';
import { equipamentsController } from '../controllers/equipamentsController.js';
import { techniciansController } from '../controllers/techniciansController.js';
import { categoryController } from '../controllers/categoryController.js';
import { locationController } from '../controllers/locationController.js';
import { workOrderController } from '../controllers/workOrderController.js';

const routes = {
  '/login': {
    page: './pages/login/login.html',
    controller: loginController,
    public: true
  },
  '/equipment': {
    page: './pages/equipaments/equipaments.html',
    controller: equipamentsController,
    public: false
  },
  '/technicians': {
    page: './pages/technicians/technicians.html',
    controller: techniciansController,
    public: false
  },
  '/register': {
    page: './pages/register/register.html',
    controller: registerController,
    public: true
  },
  '/forgot-password': {
    page: './pages/login/forgot-password.html',
    controller: forgotPasswordController,
    public: true
  },
  '/dashboard': {
    page: './pages/dashboard/dashboard.html',
    controller: dashboardController,
    public: false
  },
  '/category': {
    page: './pages/category/category.html',
    controller: categoryController,
    public: false
  },
  '/location': {
    page: './pages/location/location.html',
    controller: locationController,
    public: false
  },
  '/work-order': {
    page: './pages/workOrder/workOrder.html',
    controller: workOrderController,
    public: false
  }
};

async function getRole(user) {
  const { claims } = await user.getIdTokenResult();
  return claims.role || null;
}


export async function router() {

  const path = window.location.pathname;
  const route = routes[path];

  if (!route) {
    console.error('Rota não encontrada:', path);
    return;
  }

  const user = await route.controller.checkAuth();

  if (!route.public && !user) {
    navigate('/login', true);
    return;
  }

  const role = user ? await getRole(user) : null;
  const home = role === 'technician' ? '/work-order' : '/dashboard';

  if (route.public && user) {
    navigate('/dashboard', true);
    return;
  }

  if (role === 'technician' && !['/work-order'].includes(path)) {
    navigate('/work-order', true);
    return;
  }

  const response = await fetch(route.page);
  const html = await response.text();
  document.getElementById('app').innerHTML = html;

  if (role === 'technician') {
    document.querySelectorAll('[data-hide-for="technician"]').forEach((el) => el.remove());
  }

  route.controller.init();
}

export function navigate(path, replace = false) {
  if (replace) {
    window.history.replaceState({}, '', path);
  } else {
    window.history.pushState({}, '', path);
  }
  router();
}

window.addEventListener('popstate', router);