import { motion } from 'framer-motion';
import SummitInfo from '../components/SummitInfo';

export default function SummitInfoPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <SummitInfo />
    </motion.div>
  );
}
