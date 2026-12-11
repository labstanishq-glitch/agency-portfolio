export function logBilling(
  event: string,
  details: Record<string, string | number | boolean | null>,
): void {
  console.info(
    JSON.stringify({
      scope: "billing",
      event,
      ...details,
      at: new Date().toISOString(),
    }),
  );
}
