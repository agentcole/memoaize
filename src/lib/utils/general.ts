// Sleep for await
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
// Removes all inline styles from HTML text
export function stripInlineStyles(html: string) {
  return html.replace(/ style="[^"]*"/g, '').replace(/class="[^"]*"/g, '');
}