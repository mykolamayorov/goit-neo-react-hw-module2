import { useState, useEffect } from "react";
import "./App.css";
import Description from "./components/Description/Description";
import Feedback from "./components/Feedback/Feedback";
import Options from "./components/Options/Options";
import Notification from "./components/Notification/Notification";

const App = () => {
  const [customersFeedback, setCustomersFeedback] = useState(() => {
    const saved = localStorage.getItem("feedback");
    return saved ? JSON.parse(saved) : { good: 0, neutral: 0, bad: 0 };
  });

  const updateFeedback = (feedbackType) => {
    setCustomersFeedback((fb) => ({
      ...fb,
      [feedbackType]: fb[feedbackType] + 1,
    }));
  };

  useEffect(() => {
    localStorage.setItem("feedback", JSON.stringify(customersFeedback));
  }, [customersFeedback]);

  const totalFeedback =
    customersFeedback.good + customersFeedback.neutral + customersFeedback.bad;

  const positiveFeedback = totalFeedback
    ? Math.round((customersFeedback.good / totalFeedback) * 100)
    : 0;

  const resetFeedback = () => {
    setCustomersFeedback({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };

  return (
    <div className="appContainer">
      <Description />
      <Options
        onLeaveFeedback={updateFeedback}
        onResetFeedback={resetFeedback}
        totalFeedback={totalFeedback}
      />
      {totalFeedback === 0 ? (
        <Notification />
      ) : (
        <Feedback
          customersFeedback={customersFeedback}
          totalFeedback={totalFeedback}
          positiveFeedback={positiveFeedback}
        />
      )}
    </div>
  );
};

export default App;
