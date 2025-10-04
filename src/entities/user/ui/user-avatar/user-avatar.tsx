import Image from "next/image";

import styles from "./user-avatar.module.scss";

export const UserAvatar = ({ avatar }: { avatar?: string | undefined }) => {
  return (
    <div className={styles.userAvatarContainer}>
      <Image
        src={avatar ? avatar : "/user-default-avatar.png"}
        width={90}
        height={90}
        alt="user-avatar"
      />
    </div>
  );
};
