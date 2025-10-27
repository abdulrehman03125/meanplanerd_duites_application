import React from "react";
import { View } from "react-native";

import { MilestoneNotificationUI } from "./ui";
import { useMilestoneLogic } from "../../logic";


const MilestoneNotification = () => {
  const { isVisible, message, trialDays, onClose } = useMilestoneLogic();

  if (!isVisible) return null;

  return (
    <View>
      <MilestoneNotificationUI
        message={message}
        trialDays={trialDays}
        onClose={onClose}
      />
    </View>
  );
};

export default MilestoneNotification;
