import type { IFeedback } from "../interfaces";
import FeedbackItem from "./FeedbackItem";
import { useContext } from "react";
import FeedbackContext from "../context/FeedbackContext";
import { motion, AnimatePresence } from "framer-motion";

const FeedbackList = () => {
  const { feedbacks } = useContext(FeedbackContext);
  if (!feedbacks || feedbacks.length === 0) {
    return <p>No Feedback Yet</p>;
  }

  return (
    <div className="feedback-list">
      <AnimatePresence>
        {feedbacks.map((item: IFeedback) => (
          <motion.div
            key={item.id}
            intial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <FeedbackItem key={item.id} item={item} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>

    // WITHOUT ANIMATION
    // <div className="feedback-list">
    //   {feedbacks.map((item: IFeedback) => (
    //     <FeedbackItem key={item.id} item={item} handleDelete={handleDelete} />
    //   ))}
    // </div>
  );
};

export default FeedbackList;
