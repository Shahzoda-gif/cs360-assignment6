import { formatAge, hoursSince } from "./format.js";
import { isOverdueFor } from "./week.js";
import {
  determinePriority,
  getStatusLabel,
  PRIORITY_RANK,
  STATUS_RANK,
} from "./policy.js";

function buildRequestEntry(request, nowText) {
  const age = hoursSince(request.createdAt, nowText);
  if (Number.isNaN(age)) {
    throw new Error(`Invalid date in request ${request.id}`);
  }

  const priority = determinePriority(request, age);
  return {
    id: request.id,
    priority,
    priorityRank: PRIORITY_RANK[priority],
    age,
    status: request.status,
    title: request.title,
  };
}

function countRequests(requests, nowText) {
  if (!Array.isArray(requests)) {
    throw new TypeError("requests must be an array");
  }

  const counts = {
    total: 0,
    open: 0,
    inProgress: 0,
    blocked: 0,
    review: 0,
    done: 0,
    overdue: 0,
  };
  const entries = [];

  for (const item of requests) {
    const entry = buildRequestEntry(item, nowText);
    entries.push(entry);
    counts.total += 1;

    if (item.status === "open") {
      counts.open += 1;
    } else if (item.status === "in-progress") {
      counts.inProgress += 1;
    } else if (item.status === "blocked") {
      counts.blocked += 1;
    } else if (item.status === "review") {
      counts.review += 1;
    } else if (item.status === "done") {
      counts.done += 1;
    }

    if (isOverdueFor(item.createdAt, nowText, item.status)) {
      counts.overdue += 1;
    }
  }

  return { counts, entries };
}

function sortReportEntries(entries) {
  return [...entries].sort((left, right) => {
    if (left.priorityRank !== right.priorityRank) {
      return right.priorityRank - left.priorityRank;
    }
    if (left.age !== right.age) {
      return right.age - left.age;
    }
    return STATUS_RANK[left.status] - STATUS_RANK[right.status];
  });
}

function formatMaintenanceReport(counts, sortedEntries) {
  const lines = [
    "MAINTENANCE REPORT",
    `Total: ${counts.total}`,
    `Open: ${counts.open}`,
    `In progress: ${counts.inProgress}`,
    `Blocked: ${counts.blocked}`,
    `Review: ${counts.review}`,
    `Done: ${counts.done}`,
    `Overdue: ${counts.overdue}`,
    "--",
  ];

  for (const item of sortedEntries) {
    lines.push(
      [
        item.id,
        item.priority,
        getStatusLabel(item.status),
        formatAge(item.age),
        item.title,
      ].join(" | "),
    );
  }

  return lines.join("\n");
}

export function buildMaintenanceReport(requests, nowText) {
  const { counts, entries } = countRequests(requests, nowText);
  const sortedEntries = sortReportEntries(entries);
  return formatMaintenanceReport(counts, sortedEntries);
}