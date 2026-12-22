"use client";

import { EVENT_NAME_YEAR } from "@/constants";

import type { CalendarEvent } from "./calendar-utils";
import {
  downloadICS,
  generateGoogleCalendarURLForEvents,
} from "./calendar-utils";

type CalendarExportProps = {
  readonly events: CalendarEvent[];
  readonly calendarName?: string;
};

const formatFilename = (calendarName: string) =>
  `${calendarName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}.ics`;

const CalendarExport = ({
  events,
  calendarName = EVENT_NAME_YEAR,
}: CalendarExportProps) => {
  if (events.length === 0) {
    return null;
  }
  const filename = formatFilename(calendarName);

  const handleDownloadICS = () => {
    downloadICS(events, filename);
  };

  const handleOpenGoogleCalendar = () => {
    if (events.length === 1) {
      window.open(
        generateGoogleCalendarURLForEvents(events),
        "_blank",
        "noopener"
      );
      return;
    }

    downloadICS(events, filename);
    window.open(
      "https://calendar.google.com/calendar/u/0/r/settings/import",
      "_blank",
      "noopener"
    );
  };

  return (
    <section className="guide-calendar">
      <header className="guide-calendar-header">
        <h3>📅 Add to Calendar</h3>
        <p>Add every {EVENT_NAME_YEAR} milestone to your personal calendar.</p>
      </header>
      <div className="guide-calendar-actions">
        <button
          type="button"
          className="guide-button guide-button-primary"
          onClick={handleDownloadICS}
        >
          <span aria-hidden>📥</span>
          <span>Download .ics File</span>
        </button>
        <button
          type="button"
          className="guide-button guide-button-secondary"
          onClick={handleOpenGoogleCalendar}
        >
          <span aria-hidden>📆</span>
          <span>Import into Google Calendar</span>
        </button>
      </div>
      <p className="guide-calendar-footnote">
        {events.length > 1
          ? `The .ics file contains ${events.length} events and works with Google Calendar, Apple Calendar, Outlook, and more. We download the file and open Google's import page so events are added to your personal calendar without subscribing to an organizer calendar.`
          : "We open Google Calendar with event details pre-filled so you can save it to your personal calendar (no organizer subscription)."}
      </p>
    </section>
  );
};

export default CalendarExport;
