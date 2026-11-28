// Formatting helpers: money, percents and check times, one place so every
// page spells prices the same way.

export function usd(n) {
  return `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function dollarSaving(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

export function checkedLabel(iso) {
  return (
    new Date(iso).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'UTC',
    }) + ' UTC'
  );
}

export function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
