
const howBtn = document.getElementById("howBtn");
const panel = document.getElementById("how");
const closePanel = document.getElementById("closePanel");
const downloadBtn = document.getElementById("downloadBtn");

howBtn.addEventListener("click", () => {
  panel.hidden = false;
});

closePanel.addEventListener("click", () => {
  panel.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") panel.hidden = true;
});

downloadBtn.addEventListener("click", () => {
  const text = `ORIGIN PULL REQUEST REVIEW CHECKLIST

1. Does the diff do one thing, and does the title say which thing?
2. Trace every changed signature to its callers before approving.
3. A bug fix without a failing-test-first is a bug fix on trust.
4. Read the deleted lines as carefully as the added ones.
5. Approve the code that is there, not the code you would have written.
`;
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "origin-review-checklist.txt";
  link.click();
  URL.revokeObjectURL(url);
});
