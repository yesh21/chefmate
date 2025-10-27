import { motion } from 'framer-motion';
import { ChefHat } from 'lucide-react';

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <ChefHat className="w-12 h-12 text-primary-500" />
      </motion.div>
    </div>
  );
}

export function RecipeCardSkeleton() {
  return (
    <div className="card animate-pulse">
      <div className="h-48 bg-gray-300 dark:bg-gray-700" />
      <div className="p-4 space-y-3">
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
        <div className="flex space-x-2">
          <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-16" />
          <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-16" />
        </div>
      </div>
    </div>
  );
}

export function RecipeGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array(count)
        .fill(null)
        .map((_, i) => (
          <RecipeCardSkeleton key={i} />
        ))}
    </div>
  );
}

export function EmptyState({ title, description, icon: Icon, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-12"
    >
      {Icon && (
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block"
        >
          <Icon className="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        </motion.div>
      )}
      <h3 className="text-2xl font-display font-bold text-gray-700 dark:text-gray-300 mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">{description}</p>
      {action}
    </motion.div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center"
    >
      <p className="text-red-700 dark:text-red-400 font-medium mb-4">
        {message || 'Oops! Something went wrong.'}
      </p>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary">
          Try Again
        </button>
      )}
    </motion.div>
  );
}

export default {
  LoadingSpinner,
  RecipeCardSkeleton,
  RecipeGridSkeleton,
  EmptyState,
  ErrorMessage,
};
