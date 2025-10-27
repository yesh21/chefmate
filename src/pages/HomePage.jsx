import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Clock, Heart, TrendingUp, ArrowRight } from 'lucide-react';
import { MOODS } from '../constants/cuisines';

function HomePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-display font-bold mb-4"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-gradient">Welcome to ChefMate</span>
        </motion.h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Your personal kitchen assistant. Discover recipes based on what you have,
          how you feel, and the time you've got.
        </p>

        <Link to="/explore" className="btn-primary inline-flex items-center space-x-2">
          <span>Start Cooking</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.section>

      {/* Quick Actions */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <QuickActionCard
          icon={Sparkles}
          title="Surprise Me"
          description="Get a random recipe"
          to="/explore?random=true"
          gradient="from-purple-400 to-pink-500"
          variants={itemVariants}
        />
        <QuickActionCard
          icon={Clock}
          title="Quick Meals"
          description="Ready in 20 minutes"
          to="/explore?time=quick"
          gradient="from-yellow-400 to-orange-500"
          variants={itemVariants}
        />
        <QuickActionCard
          icon={Heart}
          title="My Favorites"
          description="Your saved recipes"
          to="/collections"
          gradient="from-red-400 to-pink-500"
          variants={itemVariants}
        />
        <QuickActionCard
          icon={TrendingUp}
          title="Popular Now"
          description="Trending recipes"
          to="/explore?category=Popular"
          gradient="from-green-400 to-teal-500"
          variants={itemVariants}
        />
      </motion.section>

      {/* Mood-Based Discovery */}
      <section>
        <h2 className="text-3xl font-display font-bold mb-6 text-gray-800 dark:text-gray-200">
          How are you feeling today?
        </h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {MOODS.map((mood) => (
            <MoodCard key={mood.id} mood={mood} variants={itemVariants} />
          ))}
        </motion.div>
      </section>

      {/* Features Preview */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
        <h2 className="text-3xl font-display font-bold mb-6 text-gray-800 dark:text-gray-200 text-center">
          Why ChefMate?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            emoji="🧠"
            title="Smart Discovery"
            description="Find recipes based on ingredients, time, mood, and dietary needs"
          />
          <FeatureCard
            emoji="📚"
            title="Personal Collections"
            description="Save and organize your favorite recipes into custom cookbooks"
          />
          <FeatureCard
            emoji="🏆"
            title="Gamification"
            description="Earn achievements, level up, and track your cooking journey"
          />
        </div>
      </section>
    </div>
  );
}

function QuickActionCard({ icon: Icon, title, description, to, gradient, variants }) {
  return (
    <motion.div variants={variants}>
      <Link to={to} className="block h-full">
        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className={`card h-full bg-gradient-to-br ${gradient} text-white p-6 cursor-pointer`}
        >
          <Icon className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-white/90">{description}</p>
        </motion.div>
      </Link>
    </motion.div>
  );
}

function MoodCard({ mood, variants }) {
  return (
    <motion.div variants={variants}>
      <Link to={`/explore?mood=${mood.id}`}>
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="card cursor-pointer"
        >
          <div className={`h-32 bg-gradient-to-br ${mood.gradient} flex items-center justify-center`}>
            <span className="text-6xl">{mood.icon}</span>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-200">
              {mood.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {mood.description}
            </p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

function FeatureCard({ emoji, title, description }) {
  return (
    <div className="text-center">
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-200">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}

export default HomePage;
