function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isKnownStatus(value) {
  return ["todo", "in_progress", "done"].includes(value);
}

module.exports = {
  isNonEmptyString,
  isKnownStatus
};
