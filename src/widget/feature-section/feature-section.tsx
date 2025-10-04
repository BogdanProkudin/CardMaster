import styles from "./feature-section.module.scss";

import { FeatureCard } from "./components/feature-card";
import { FEATURES_ITEMS } from "./components/feature-card/model/config";

export const FeatureSection = () => {
  return (
    <section className={styles.featureSection}>
      <div className={styles.flexContainer}>
        {FEATURES_ITEMS.map((feature) => {
          return (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              icon={feature.icon}
            />
          );
        })}
      </div>
    </section>
  );
};
