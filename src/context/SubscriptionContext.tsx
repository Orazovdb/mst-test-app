import React from "react";

export type SubscriptionContextValue = {
  isSubscribed: boolean;
  setIsSubscribed: (value: boolean) => void;
};

export const SubscriptionContext = React.createContext<SubscriptionContextValue>({
  isSubscribed: false,
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  setIsSubscribed: () => {},
});

