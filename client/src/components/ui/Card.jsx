import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = true, ...props }) {
  const Component = hover ? motion.div : 'div';
  const motionProps = hover
    ? {
        whileHover: { y: -2, transition: { duration: 0.2 } },
        className: `glass rounded-2xl p-6 transition-shadow hover:shadow-lg hover:shadow-indigo-500/5 ${className}`,
      }
    : { className: `glass rounded-2xl p-6 ${className}` };

  return (
    <Component {...motionProps} {...props}>
      {children}
    </Component>
  );
}
