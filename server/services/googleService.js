import { google } from 'googleapis';

// NOTE: requires GOOGLE_CLIENT_ID/SECRET/REDIRECT_URI and a stored refresh token per user.
// For now we expose helpers; wire OAuth flow when credentials are available.

export const oauthClient = () =>
  new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );

export const createMeetEvent = async ({ refreshToken, summary, description, startISO, endISO, attendees, withMeet = true }) => {
  const auth = oauthClient();
  auth.setCredentials({ refresh_token: refreshToken });
  const calendar = google.calendar({ version: 'v3', auth });

  const requestBody = {
    summary,
    description,
    start: { dateTime: startISO },
    end: { dateTime: endISO },
    attendees: attendees?.map((email) => ({ email })),
  };
  if (withMeet) {
    requestBody.conferenceData = {
      createRequest: { requestId: `meet-${Date.now()}`, conferenceSolutionKey: { type: 'hangoutsMeet' } },
    };
  }

  const event = await calendar.events.insert({
    calendarId: 'primary',
    conferenceDataVersion: withMeet ? 1 : 0,
    requestBody,
  });

  return {
    eventId: event.data.id,
    meetLink: event.data.hangoutLink || '',
    htmlLink: event.data.htmlLink,
  };
};
