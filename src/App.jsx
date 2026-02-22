import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WardrobeProvider } from './context/WardrobeCtx';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import WardrobePage from './pages/WardrobePage';
import OutfitBuilderPage from './pages/OutfitBuilderPage';

function App() {
    return (
        <WardrobeProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<DashboardPage />} />
                        <Route path="wardrobe" element={<WardrobePage />} />
                        <Route path="outfits" element={<OutfitBuilderPage />} />
                    </Route>
                </Routes>
            </Router>
        </WardrobeProvider>
    );
}

export default App;
