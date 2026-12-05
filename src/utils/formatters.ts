export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recently';

  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 30) return `${diffDays}d ago`;
  if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `${months}mo ago`;
  }
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function getLeetCodeBadgeUrl(icon: string): string {
  if (!icon) return '';
  if (icon.startsWith('http://') || icon.startsWith('https://')) {
    return icon;
  }
  return `https://leetcode.com${icon.startsWith('/') ? icon : `/${icon}`}`;
}
