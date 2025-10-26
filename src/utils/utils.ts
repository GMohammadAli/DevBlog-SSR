// small helper: escape text
export function escapeHtml(str = "") {
  return ("" + str).replace(/[&<>"']/g, (tag) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[tag] || tag;
  });
}

export const getReadTime = (content: string) => {
  // 1 min for 250 words
  return Math.ceil(content.length / 250) + " min Read";
};
