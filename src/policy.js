export const OVERDUE_HOURS = 24;
export const HIGH_PRIORITY_AGE_HOURS = 72;
export const MEDIUM_PRIORITY_AGE_HOURS = 24;

export const PRIORITY_LABEL = {
  HIGH: "HIGH",
  MEDIUM: "MEDIUM",
  LOW: "LOW",
};

export const PRIORITY_RANK = {
  [PRIORITY_LABEL.HIGH]: 3,
  [PRIORITY_LABEL.MEDIUM]: 2,
  [PRIORITY_LABEL.LOW]: 1,
};

export const STATUS_RANK = {
  open: 1,
  "in-progress": 2,
  blocked: 3,
  review: 4,
  done: 5,
};

const STATUS_LABEL_BY_CODE = {
  open: "Open",
  "in-progress": "In progress",
  blocked: "Blocked",
  review: "Review",
  done: "Done",
};

export function getStatusLabel(status) {
  return STATUS_LABEL_BY_CODE[status] ?? STATUS_LABEL_BY_CODE.open;
}

export function isHighPriority(request, ageHours) {
  return request.impact === "high" || ageHours >= HIGH_PRIORITY_AGE_HOURS;
}

export function isMediumPriority(request, ageHours) {
  return request.impact === "medium" || ageHours >= MEDIUM_PRIORITY_AGE_HOURS;
}

export function determinePriority(request, ageHours) {
  if (isHighPriority(request, ageHours)) {
    return PRIORITY_LABEL.HIGH;
  }
  if (isMediumPriority(request, ageHours)) {
    return PRIORITY_LABEL.MEDIUM;
  }
  return PRIORITY_LABEL.LOW;
}