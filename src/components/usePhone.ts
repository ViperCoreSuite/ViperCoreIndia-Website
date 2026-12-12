"use client";

import { useEffect, useState } from "react";

/* ViperCore is a Windows program. A phone can pay for it and read about it,
 * but it cannot install it, so the download flow sends phone visitors to
 * their PC instead of handing a 110 MB .exe to a device that cannot run it.
 *
 * Decided from the user agent, not the viewport: a narrow browser window on
 * a Windows laptop is still a laptop. False until mounted, so the server
 * render and the first client render agree. */
export function usePhone(): boolean {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    setPhone(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent));
  }, []);
  return phone;
}
