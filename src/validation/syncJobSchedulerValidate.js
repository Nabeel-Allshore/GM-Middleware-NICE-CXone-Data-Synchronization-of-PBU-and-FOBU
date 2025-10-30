export function validateSchedulerForm(form, defaultValuationState = {}) {
  const errors = { ...defaultValuationState, isValid: true };

  if (form.scheduleType === "Recurring" && !form.recurs) {
    errors.recurs = "Please select a recurrence type.";
    errors.isValid = false;
  }

  if (!form.startDate) {
    errors.startDate = "Start date is required.";
    errors.isValid = false;
  }
  if (!form.startTime) {
    errors.startTime = "Start time is required.";
    errors.isValid = false;
  }

  if (form.scheduleType === "Recurring" && form.recurs === "Daily") {
    if (!form.dailyInterval || Number(form.dailyInterval) < 1) {
      errors.dailyInterval = "Enter a valid daily interval.";
      errors.isValid = false;
    }
  }

  if (form.scheduleType === "Recurring" && form.recurs === "Weekly") {
    if (!form.weeklyInterval || Number(form.weeklyInterval) < 1) {
      errors.weeklyInterval = "Enter a valid weekly interval.";
      errors.isValid = false;
    }
    if (!form.weeklyDays || form.weeklyDays.length === 0) {
      errors.weeklyDays = "Select at least one day.";
      errors.isValid = false;
    }
  }

  if (form.scheduleType === "Recurring" && form.endType === "On" && !form.endDate) {
    errors.endDate = "End date is required.";
    errors.isValid = false;
  }
  if (
    form.endType === "After" &&
    (!form.endOccurrences || Number(form.endOccurrences) < 1)
  ) {
    errors.endOccurrences = "Enter a valid number of occurrences.";
    errors.isValid = false;
  }

  return errors;
}
