"use client";

import { Toaster as Sonner, ToasterProps } from "sonner";
import { useTheme } from "../../contexts/ThemeContext";

/* PUUS 토스트처럼 진한 회색 바탕에 흰 글자 한 줄. 종류는 아이콘으로만 구분한다 */
const Toaster = ({ ...props }: ToasterProps) => {
  const { isDark } = useTheme();

  return (
    <Sonner
      theme={isDark ? "dark" : "light"}
      className="toaster group"
      style={
        {
          "--normal-bg": isDark ? "#2a2a2a" : "var(--k-gray-900)",
          "--normal-text": "#ffffff",
          "--normal-border": "transparent",
          "--border-radius": "var(--k-radius)",
          fontFamily: "var(--k-font)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
