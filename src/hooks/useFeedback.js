import { useContext } from "react";
import { FeedbackContext } from "../context/feedback-context";

export const useFeedback = () => useContext(FeedbackContext);
