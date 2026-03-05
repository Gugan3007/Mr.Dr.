import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Brain, 
  Shield, 
  Activity, 
  FileText, 
  Clock, 
  CheckCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const features = [
    {
      icon: Brain,
      title: 'Real-time AI Analysis',
      description: 'Advanced machine learning algorithms analyze your symptoms instantly, providing accurate preliminary assessments.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FileText,
      title: 'Personalized Recovery Plans',
      description: 'Get customized health recommendations and recovery protocols tailored to your specific condition and medical history.',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Shield,
      title: 'Secure Medical Records',
      description: 'Your health data is encrypted and stored securely with industry-leading privacy standards and HIPAA compliance.',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const stats = [
    { number: '500K+', label: 'Assessments Completed' },
    { number: '98%', label: 'Accuracy Rate' },
    { number: '24/7', label: 'AI Availability' },
    { number: '130+', label: 'Symptoms Analyzed' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
              >
                <Sparkles className="h-4 w-4 text-yellow-300" />
                <span className="text-sm font-medium">Powered by Advanced Machine Learning</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Advanced AI Medical Assistance at Your{' '}
                <span className="bg-gradient-to-r from-yellow-300 to-yellow-100 bg-clip-text text-transparent">
                  Fingertips
                </span>
              </h1>

              <p className="text-xl text-blue-50 mb-8 leading-relaxed">
                Get instant, AI-powered health assessments and personalized recommendations. 
                Your journey to better health starts here.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(user ? '/assessment' : '/register')}
                  className="bg-white text-trustBlue-600 hover:bg-blue-50 font-bold py-4 px-8 rounded-lg shadow-xl flex items-center justify-center space-x-2 group transition-all"
                >
                  <span>Start Health Assessment</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 font-semibold py-4 px-8 rounded-lg border-2 border-white/30 transition-all"
                >
                  Learn More
                </motion.button>
              </div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-12 flex flex-wrap gap-6 items-center"
              >
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <Shield className="h-5 w-5 text-green-300" />
                  <span className="text-sm font-medium">Data Security</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-300" />
                  <span className="text-sm font-medium">HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <Brain className="h-5 w-5 text-green-300" />
                  <span className="text-sm font-medium">AI-Powered</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Image/Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl rounded-3xl transform rotate-6"></div>
                <div className="relative bg-white/20 backdrop-blur-xl rounded-3xl p-8 border border-white/30">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 space-y-3">
                      <Activity className="h-8 w-8 text-trustBlue-600" />
                      <div className="h-2 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-2 bg-slate-200 rounded w-1/2"></div>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 space-y-3">
                      <Brain className="h-8 w-8 text-purple-600" />
                      <div className="h-2 bg-slate-200 rounded w-2/3"></div>
                      <div className="h-2 bg-slate-200 rounded w-3/4"></div>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 space-y-3">
                      <FileText className="h-8 w-8 text-emerald-600" />
                      <div className="h-2 bg-slate-200 rounded w-1/2"></div>
                      <div className="h-2 bg-slate-200 rounded w-2/3"></div>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 space-y-3">
                      <Clock className="h-8 w-8 text-amber-600" />
                      <div className="h-2 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-2 bg-slate-200 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-trustBlue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50 medical-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Choose Mr.Dr.?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Experience the future of healthcare with our advanced AI-powered platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -8 }}
                  className="card group cursor-pointer"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-trustBlue-600 to-trustBlue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Take Control of Your Health?
            </h2>
            <p className="text-xl text-blue-50 mb-8 leading-relaxed">
              Join thousands of users who trust Mr.Dr. for accurate health assessments and personalized care recommendations.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(user ? '/assessment' : '/register')}
              className="bg-white text-trustBlue-600 hover:bg-blue-50 font-bold py-4 px-8 rounded-lg shadow-xl inline-flex items-center space-x-2 transition-all"
            >
              <span>Get Started Now</span>
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
