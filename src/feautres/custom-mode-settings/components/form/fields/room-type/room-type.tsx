import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import styles from "./room-type.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { CreateGameFormApi } from "@/shared/hook/choose-mode/use-create-room";

// eslint-disable-next-line import/no-relative-parent-imports
import { ROOM_TYPES } from "@/feautres/custom-mode-settings/model/constants";

type RoomTypeProps = {
  form: CreateGameFormApi;
};

export const RoomType = ({ form }: RoomTypeProps) => {
  return (
    <div className={styles.roomTypeContainer}>
      <div className={styles.roomTypeLeft}>
        <Image
          className={styles.roomTypeIcon}
          width={60}
          height={60}
          alt="room-private-icon"
          src="/room-private-icon.png"
        />
        <span>Room Type</span>
      </div>
      <div className={styles.roomTypeRight}>
        <form.Field
          name="roomType"
          children={(field) => {
            const value = field.state.value;
            const nextOption =
              value === ROOM_TYPES.PUBLIC
                ? ROOM_TYPES.PRIVATE
                : ROOM_TYPES.PUBLIC;

            return (
              <div className={styles.roomTypeSelectContainer}>
                <button
                  type="button"
                  id="roomType"
                  onBlur={field.handleBlur}
                  onClick={() => field.handleChange(nextOption)}
                  className={styles.roomTypeSelectInput}
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={value}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      {value.replace("p", "P")}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
};
