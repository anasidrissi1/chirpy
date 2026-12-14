export function formatRelativeTime(iso: string, now: Date = new Date()): string {
    const diffInSeconds = Math.round((new Date(iso).getTime() - now.getTime()) / 1000);
    const absSeconds = Math.abs(diffInSeconds);
    const sign = diffInSeconds <= 0 ? -1 : 1;
  
    const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });
  
    if (absSeconds < 3600) {
      const minutes = Math.max(1, Math.round(absSeconds / 60)) * sign;
      return rtf.format(minutes, "minute");
    }
  
    if (absSeconds < 86400) {
      const hours = Math.max(1, Math.round(absSeconds / 3600)) * sign;
      return rtf.format(hours, "hour");
    }
  
    const days = Math.max(1, Math.round(absSeconds / 86400)) * sign;
    return rtf.format(days, "day");
  }
  