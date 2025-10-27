import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserPreferencesProvider } from './contexts/UserPreferencesContext';
import { RecipeCollectionProvider } from './contexts/RecipeCollectionContext';
import Layout from './components/shared/Layout';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import CollectionsPage from './pages/CollectionsPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <Router>
      <UserPreferencesProvider>
        <RecipeCollectionProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/recipe/:id" element={<RecipeDetailPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </Layout>
        </RecipeCollectionProvider>
      </UserPreferencesProvider>
    </Router>
  );
}

export default App;
