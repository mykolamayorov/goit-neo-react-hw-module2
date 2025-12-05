import styles from "./Feedback.module.css";

const Feedback = ({ customersFeedback, totalFeedback, positiveFeedback }) => {
  return (
    <div className={styles.fbContainer}>
      <ul>
        <li>Good: {customersFeedback.good}</li>
        <li>Neutral: {customersFeedback.neutral}</li>
        <li>Bad: {customersFeedback.bad}</li>
        <li>Total: {totalFeedback}</li>
        <li>Positive: {positiveFeedback}%</li>
      </ul>
    </div>
  );
};

export default Feedback;
