import AuthPages from "./auth/AuthPages";
import { Dashboard } from './Features/Dashboard'


const routes = [
    {
        path: '/login',
        element: <AuthPages />,
    },
    {
        path: 'dashboard',
        element: <Dashboard />,
        protected: true
    }
];

export default routes;