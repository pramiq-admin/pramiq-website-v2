"use client";

import { createContext, useCallback, useContext, useState } from "react";

const BriefContext = createContext({ open: () => {} });

export const BriefProvider = ({ children }) => {
  const [state, setState] = useState({ isOpen: false, inquiryType: "General Inquiry", cta: "" });
  const open = useCallback((inquiryType = "General Inquiry", cta = "") => {
    setState({ isOpen: true, inquiryType, cta });
  }, []);
  const close = useCallback(() => setState((s) => ({ ...s, isOpen: false })), []);
  return <BriefContext.Provider value={{ ...state, open, close }}>{children}</BriefContext.Provider>;
};

export const useBrief = () => useContext(BriefContext);
