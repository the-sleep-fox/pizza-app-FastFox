import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PizzaCustomizer from './components/PizzaCustomizer';
import OrderTracker from './components/OrderTracker';
import MenuManager from './components/MenuManager';

function App() {
    return (
        <BrowserRouter>
            <nav style={{
                padding: '20px',
                background: '#FF4444',
                color: 'white',
                display: 'flex',
                gap: '20px'
            }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
                    🍕 Конструктор
                </Link>
                <Link to="/orders" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
                    📦 Заказы
                </Link>
                <Link to="/menu" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
                    🍽️ Меню
                </Link>
            </nav>
            <Routes>
                <Route path="/" element={<PizzaCustomizer />} />
                <Route path="/pizza" element={<PizzaCustomizer />} />
                <Route path="/orders" element={<OrderTracker />} />
                <Route path="/menu" element={<MenuManager />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;  // ← ЭТО ОБОЯЗЯТЕЛЬНО!
