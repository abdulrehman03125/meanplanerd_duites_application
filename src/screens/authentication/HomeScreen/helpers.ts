export const getMotivationalMessage = (): string => {
  const messages = [
    "Keep the pace! You're doing great.",
    "Stay consistent — your health is your wealth!",
    "You’re crushing your meal goals!",
    "Great job! Keep up your nutrition streak.",
  ];

  const randomIndex = Math.floor(Math.random() * messages.length);
  return messages[randomIndex];
};
