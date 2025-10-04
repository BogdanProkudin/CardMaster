import styles from "./feature-card.module.scss";

type FeatureCardProps = {
  title: string;
  icon: string;
};

export const FeatureCard = ({ title, icon }: FeatureCardProps) => {
  return (
    <button className={styles.featureCard}>
      <img src={icon} alt="icon" />
      <span>{title}</span>
    </button>
  );
};
