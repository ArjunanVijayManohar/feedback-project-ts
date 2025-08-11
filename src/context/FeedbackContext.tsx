import { createContext, useState, type ReactNode } from "react";
import type { AddFeedback, IFeedback } from "../interfaces/index";
import { v4 as uuidv4 } from "uuid";

interface FeedbackContextType {
  feedbacks: IFeedback[];
  feedbackEdit: {
    item: IFeedback;
    edit: boolean;
  };
  deleteFeedback: (id: number | string) => void;
  addFeedback: (feedback: AddFeedback) => void;
  editFeedback: (item: IFeedback) => void;
  updateFeedback: (id: number | string, updItem: AddFeedback) => void;
}

const FeedbackContext = createContext({} as FeedbackContextType);

export const FeedbackProvider = ({ children }: { children: ReactNode }) => {
  const [feedbacks, setFeedbacks] = useState<IFeedback[]>([
    {
      id: 1,
      text: "This is feedback item 1",
      rating: 10,
    },
    {
      id: 2,
      text: "This is feedback item 2",
      rating: 7,
    },
    {
      id: 3,
      text: "This is feedback item 3",
      rating: 8,
    },
  ]);

  const [feedbackEdit, setFeedbackEdit] = useState<{ item: IFeedback, edit: boolean; }>({
    item: {id: '', text: '', rating: null},
    edit: false,
  });

  //Delete Feedback
  const deleteFeedback = (id: number | string) => {
    if (window.confirm("Are you sure you want to delete this feedback?")) {
      setFeedbacks(feedbacks.filter((item: IFeedback) => item.id !== id));
    }
  };

  //Add Feedback
  const addFeedback = (newFeedback: AddFeedback) => {
    setFeedbacks([{...newFeedback, id: uuidv4()}, ...feedbacks]);
  };

  //Update feedback item
  const updateFeedback = (id: number | string, updItem: AddFeedback) => {
    setFeedbacks(
      feedbacks.map((item) => (item.id === id ? { ...item, ...updItem } : item))
    );
  };

  //Set item to be update
  const editFeedback = (item: IFeedback) => {
    setFeedbackEdit({
      item,
      edit: true,
    });
  };

  return (
    <FeedbackContext.Provider
      value={{
        feedbacks,
        feedbackEdit,
        deleteFeedback,
        addFeedback,
        editFeedback,
        updateFeedback,
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
};

export default FeedbackContext;
