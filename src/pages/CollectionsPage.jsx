import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, BookMarked, Trash2, Edit2, X, Heart } from 'lucide-react';
import { useRecipeCollection } from '../contexts/RecipeCollectionContext';
import { useUserPreferences } from '../contexts/UserPreferencesContext';
import { Link } from 'react-router-dom';
import RecipeGrid from '../components/recipes/RecipeGrid';
import { EmptyState } from '../components/shared/LoadingStates';

function CollectionsPage() {
  const { collections, createCollection, deleteCollection, updateCollection, removeRecipeFromCollection } = useRecipeCollection();
  const { favorites } = useUserPreferences();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [newCollectionDescription, setNewCollectionDescription] = useState('');

  const handleCreateCollection = () => {
    if (!newCollectionName.trim()) return;

    if (editingCollection) {
      updateCollection(editingCollection.id, {
        name: newCollectionName,
        description: newCollectionDescription,
      });
      setEditingCollection(null);
    } else {
      createCollection(newCollectionName, newCollectionDescription);
    }

    setNewCollectionName('');
    setNewCollectionDescription('');
    setShowCreateModal(false);
  };

  const handleEditCollection = (collection) => {
    setEditingCollection(collection);
    setNewCollectionName(collection.name);
    setNewCollectionDescription(collection.description);
    setShowCreateModal(true);
  };

  const handleDeleteCollection = (collectionId) => {
    if (confirm('Are you sure you want to delete this collection?')) {
      deleteCollection(collectionId);
      if (selectedCollection?.id === collectionId) {
        setSelectedCollection(null);
      }
    }
  };

  const handleRemoveRecipe = (collectionId, recipeId) => {
    if (confirm('Remove this recipe from the collection?')) {
      removeRecipeFromCollection(collectionId, recipeId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2 text-gradient">
            My Collections
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Organize your favorite recipes into custom cookbooks
          </p>
        </div>
        <button
          onClick={() => {
            setEditingCollection(null);
            setNewCollectionName('');
            setNewCollectionDescription('');
            setShowCreateModal(true);
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>New Collection</span>
        </button>
      </div>

      {/* Favorites Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
              <Heart className="w-6 h-6 text-red-500 fill-current" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Favorites
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {favorites.length} recipe{favorites.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
          {favorites.length > 0 && (
            <button
              onClick={() =>
                setSelectedCollection({
                  id: 'favorites',
                  name: 'Favorites',
                  recipes: favorites,
                })
              }
              className="text-primary-500 hover:text-primary-600 font-medium"
            >
              View All →
            </button>
          )}
        </div>

        {favorites.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            No favorites yet. Start exploring recipes!
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {favorites.slice(0, 4).map((recipe) => (
              <Link key={recipe.idMeal} to={`/recipe/${recipe.idMeal}`}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative rounded-lg overflow-hidden shadow-md"
                >
                  <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                    <p className="text-white text-sm font-medium p-2 line-clamp-1">
                      {recipe.strMeal}
                    </p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </motion.div>

      {/* Collections Grid */}
      <div>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          Custom Collections
        </h2>

        {collections.length === 0 ? (
          <EmptyState
            icon={BookMarked}
            title="No collections yet"
            description="Create your first collection to organize recipes by occasion, cuisine, or any way you like!"
            action={
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                Create Your First Collection
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                className="card p-6 cursor-pointer"
                onClick={() => setSelectedCollection(collection)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                      <BookMarked className="w-6 h-6 text-primary-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                        {collection.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {collection.recipes.length} recipe{collection.recipes.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditCollection(collection);
                      }}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCollection(collection.id);
                      }}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                    </button>
                  </div>
                </div>

                {collection.description && (
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {collection.description}
                  </p>
                )}

                {/* Recipe Preview */}
                {collection.recipes.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {collection.recipes.slice(0, 3).map((recipe) => (
                      <img
                        key={recipe.idMeal}
                        src={recipe.strMealThumb}
                        alt={recipe.strMeal}
                        className="w-full h-16 object-cover rounded"
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="card p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {editingCollection ? 'Edit Collection' : 'New Collection'}
                </h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Collection Name *
                  </label>
                  <input
                    type="text"
                    value={newCollectionName}
                    onChange={(e) => setNewCollectionName(e.target.value)}
                    placeholder="e.g., Date Night Recipes"
                    className="input-field"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description (optional)
                  </label>
                  <textarea
                    value={newCollectionDescription}
                    onChange={(e) => setNewCollectionDescription(e.target.value)}
                    placeholder="What kind of recipes will this collection have?"
                    className="input-field resize-none"
                    rows={3}
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateCollection}
                    className="flex-1 btn-primary"
                    disabled={!newCollectionName.trim()}
                  >
                    {editingCollection ? 'Save Changes' : 'Create Collection'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collection Detail Modal */}
      <AnimatePresence>
        {selectedCollection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto"
            onClick={() => setSelectedCollection(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="card p-6 max-w-5xl w-full my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {selectedCollection.name}
                  </h2>
                  {selectedCollection.description && (
                    <p className="text-gray-600 dark:text-gray-400">
                      {selectedCollection.description}
                    </p>
                  )}
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                    {selectedCollection.recipes.length} recipe{selectedCollection.recipes.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCollection(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {selectedCollection.recipes.length === 0 ? (
                <div className="text-center py-12">
                  <BookMarked className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    This collection is empty
                  </p>
                  <Link
                    to="/explore"
                    className="btn-primary inline-block"
                    onClick={() => setSelectedCollection(null)}
                  >
                    Explore Recipes
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {selectedCollection.recipes.map((recipe) => (
                    <div key={recipe.idMeal} className="relative">
                      {selectedCollection.id !== 'favorites' && (
                        <button
                          onClick={() => handleRemoveRecipe(selectedCollection.id, recipe.idMeal)}
                          className="absolute top-2 right-2 z-10 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-colors"
                          title="Remove from collection"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                      <Link to={`/recipe/${recipe.idMeal}`} onClick={() => setSelectedCollection(null)}>
                        <motion.div
                          whileHover={{ scale: 1.03 }}
                          className="card overflow-hidden"
                        >
                          <img
                            src={recipe.strMealThumb}
                            alt={recipe.strMeal}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-4">
                            <h3 className="font-bold text-gray-900 dark:text-gray-100 line-clamp-2">
                              {recipe.strMeal}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {recipe.strCategory} • {recipe.strArea}
                            </p>
                          </div>
                        </motion.div>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CollectionsPage;
